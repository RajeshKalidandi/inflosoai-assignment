const express = require('express');
const { authenticateToken, requireVerification } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// @route   GET /api/protected/profile
// @desc    Get user profile (protected route example)
// @access  Private
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    // User is available in req.user from the authenticateToken middleware
    const user = await User.findById(req.user._id).select('-password');
    
    res.status(200).json({
      message: 'Protected route accessed successfully',
      user: user,
      accessedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Protected route error:', error);
    res.status(500).json({
      message: 'Server error accessing protected resource'
    });
  }
});

// @route   PUT /api/protected/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { firstName, lastName, bio } = req.body;
    const updates = {};

    // Only update provided fields
    if (firstName) updates.firstName = firstName.trim();
    if (lastName) updates.lastName = lastName.trim();
    if (bio !== undefined) updates.bio = bio.trim();

    // Validate bio length
    if (updates.bio && updates.bio.length > 500) {
      return res.status(400).json({
        message: 'Bio cannot exceed 500 characters'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { 
        new: true, 
        runValidators: true 
      }
    ).select('-password');

    res.status(200).json({
      message: 'Profile updated successfully',
      user: user
    });

  } catch (error) {
    console.error('Profile update error:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      message: 'Server error updating profile'
    });
  }
});

// @route   GET /api/protected/users
// @desc    Get all users (example for admin-like functionality)
// @access  Private
router.get('/users', authenticateToken, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const users = await User.find({ isActive: true })
      .select('-password -loginAttempts -lockUntil')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Math.min(limit, 50)); // Cap at 50 users per request

    const total = await User.countDocuments({ isActive: true });

    res.status(200).json({
      message: 'Users retrieved successfully',
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error('Users retrieval error:', error);
    res.status(500).json({
      message: 'Server error retrieving users'
    });
  }
});

// @route   GET /api/protected/dashboard
// @desc    Get user dashboard data
// @access  Private
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    const user = req.user;
    
    // This would typically include user-specific data like:
    // - Posts count
    // - Followers/Following count
    // - Recent activity
    // For now, we'll return basic stats
    
    const userStats = {
      accountCreated: user.createdAt,
      lastLogin: user.lastLogin,
      isVerified: user.isVerified,
      profileCompletion: calculateProfileCompletion(user)
    };

    res.status(200).json({
      message: 'Dashboard data retrieved successfully',
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email
      },
      stats: userStats
    });

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      message: 'Server error retrieving dashboard data'
    });
  }
});

// Helper function to calculate profile completion percentage
const calculateProfileCompletion = (user) => {
  let completion = 0;
  const fields = ['firstName', 'lastName', 'email', 'username', 'bio'];
  const optionalFields = ['profilePicture'];

  // Required fields (80% of completion)
  fields.forEach(field => {
    if (user[field] && user[field].toString().trim().length > 0) {
      completion += 16; // 80% / 5 fields = 16% per field
    }
  });

  // Optional fields (20% of completion)
  optionalFields.forEach(field => {
    if (user[field] && user[field].toString().trim().length > 0) {
      completion += 20; // 20% for profile picture
    }
  });

  return Math.min(completion, 100);
};

module.exports = router;