const express = require('express');
const User = require('../models/User');
const { 
  authenticateToken, 
  generateToken, 
  generateRefreshToken, 
  verifyRefreshToken,
  rateLimitByIP 
} = require('../middleware/auth');
const { 
  validateRegistration, 
  validateLogin, 
  validatePasswordChange,
  sanitizeInput 
} = require('../middleware/validation');

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', 
  rateLimitByIP(5, 15 * 60 * 1000), // 5 attempts per 15 minutes
  sanitizeInput,
  validateRegistration,
  async (req, res) => {
    try {
      const { username, email, password, firstName, lastName, bio } = req.body;

      // Check if user already exists
      await User.checkDuplicates(username, email);

      // Create new user
      const user = new User({
        username,
        email: email.toLowerCase(),
        password,
        firstName,
        lastName,
        bio: bio || ''
      });

      await user.save();

      // Generate tokens
      const accessToken = generateToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      // Remove password from response
      const userResponse = user.toJSON();

      res.status(201).json({
        message: 'User registered successfully',
        user: userResponse,
        tokens: {
          accessToken,
          refreshToken,
          expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        }
      });

    } catch (error) {
      console.error('Registration error:', error);

      // Handle validation errors
      if (error.name === 'ValidationError') {
        const errors = Object.values(error.errors).map(err => err.message);
        return res.status(400).json({
          message: 'Validation failed',
          errors
        });
      }

      // Handle duplicate key errors
      if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];
        return res.status(400).json({
          message: `${field === 'email' ? 'Email' : 'Username'} already exists`
        });
      }

      // Handle custom errors (from User.checkDuplicates)
      if (error.message.includes('already exists')) {
        return res.status(400).json({
          message: error.message
        });
      }

      res.status(500).json({
        message: 'Server error during registration'
      });
    }
  }
);

// @route   POST /api/auth/login
// @desc    Login user and return JWT
// @access  Public
router.post('/login',
  rateLimitByIP(5, 15 * 60 * 1000), // 5 attempts per 15 minutes
  sanitizeInput,
  validateLogin,
  async (req, res) => {
    try {
      const { identifier, password } = req.body;

      // Find user and validate credentials
      const user = await User.findByCredentials(identifier, password);

      // Generate tokens
      const accessToken = generateToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      // Remove sensitive information from response
      const userResponse = user.toJSON();

      res.status(200).json({
        message: 'Login successful',
        user: userResponse,
        tokens: {
          accessToken,
          refreshToken,
          expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        }
      });

    } catch (error) {
      console.error('Login error:', error);

      // Handle authentication errors
      if (error.message.includes('Invalid login credentials') || 
          error.message.includes('Account is temporarily locked')) {
        return res.status(401).json({
          message: error.message
        });
      }

      res.status(500).json({
        message: 'Server error during login'
      });
    }
  }
);

// @route   POST /api/auth/refresh
// @desc    Refresh access token using refresh token
// @access  Public
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        message: 'Refresh token is required'
      });
    }

    // Verify refresh token
    const decoded = verifyRefreshToken(refreshToken);

    // Check if user still exists and is active
    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      return res.status(401).json({
        message: 'Invalid refresh token or user not found'
      });
    }

    // Generate new tokens
    const newAccessToken = generateToken(user._id);
    const newRefreshToken = generateRefreshToken(user._id);

    res.status(200).json({
      message: 'Tokens refreshed successfully',
      tokens: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
      }
    });

  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(401).json({
      message: 'Invalid refresh token'
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', authenticateToken, async (req, res) => {
  try {
    res.status(200).json({
      message: 'User profile retrieved successfully',
      user: req.user
    });
  } catch (error) {
    console.error('Profile retrieval error:', error);
    res.status(500).json({
      message: 'Server error retrieving profile'
    });
  }
});

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password',
  authenticateToken,
  validatePasswordChange,
  async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;

      // Get user with password field
      const user = await User.findById(req.user._id);
      
      // Verify current password
      const isCurrentPasswordValid = await user.comparePassword(currentPassword);
      if (!isCurrentPasswordValid) {
        return res.status(400).json({
          message: 'Current password is incorrect'
        });
      }

      // Update password
      user.password = newPassword;
      await user.save();

      res.status(200).json({
        message: 'Password changed successfully'
      });

    } catch (error) {
      console.error('Password change error:', error);
      
      if (error.message.includes('Account is temporarily locked')) {
        return res.status(423).json({
          message: error.message
        });
      }

      res.status(500).json({
        message: 'Server error changing password'
      });
    }
  }
);

// @route   POST /api/auth/logout
// @desc    Logout user (client-side token removal)
// @access  Private
router.post('/logout', authenticateToken, (req, res) => {
  // Note: With JWT, logout is primarily handled client-side by removing the token
  // For enhanced security, you could implement a token blacklist
  res.status(200).json({
    message: 'Logout successful. Please remove tokens from client storage.'
  });
});

// @route   GET /api/auth/validate
// @desc    Validate if token is still valid
// @access  Private
router.get('/validate', authenticateToken, (req, res) => {
  res.status(200).json({
    message: 'Token is valid',
    user: req.user,
    isValid: true
  });
});

module.exports = router;