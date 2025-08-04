// Validation middleware for user input
const validateRegistration = (req, res, next) => {
  const { username, email, password, firstName, lastName } = req.body;
  const errors = [];

  // Username validation
  if (!username) {
    errors.push('Username is required');
  } else if (username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  } else if (username.length > 30) {
    errors.push('Username cannot exceed 30 characters');
  } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    errors.push('Username can only contain letters, numbers, and underscores');
  }

  // Email validation
  if (!email) {
    errors.push('Email is required');
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errors.push('Please provide a valid email address');
  }

  // Password validation
  if (!password) {
    errors.push('Password is required');
  } else {
    const passwordErrors = validatePassword(password);
    errors.push(...passwordErrors);
  }

  // First name validation
  if (!firstName) {
    errors.push('First name is required');
  } else if (firstName.trim().length === 0) {
    errors.push('First name cannot be empty');
  } else if (firstName.length > 50) {
    errors.push('First name cannot exceed 50 characters');
  }

  // Last name validation
  if (!lastName) {
    errors.push('Last name is required');
  } else if (lastName.trim().length === 0) {
    errors.push('Last name cannot be empty');
  } else if (lastName.length > 50) {
    errors.push('Last name cannot exceed 50 characters');
  }

  // Bio validation (if provided)
  if (req.body.bio && req.body.bio.length > 500) {
    errors.push('Bio cannot exceed 500 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { identifier, password } = req.body;
  const errors = [];

  // Identifier (username or email) validation
  if (!identifier) {
    errors.push('Username or email is required');
  } else if (identifier.trim().length === 0) {
    errors.push('Username or email cannot be empty');
  }

  // Password validation
  if (!password) {
    errors.push('Password is required');
  } else if (password.trim().length === 0) {
    errors.push('Password cannot be empty');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validatePassword = (password) => {
  const errors = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (password.length > 128) {
    errors.push('Password cannot exceed 128 characters');
  }

  if (!/(?=.*[a-z])/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (!/(?=.*[@$!%*?&])/.test(password)) {
    errors.push('Password must contain at least one special character (@$!%*?&)');
  }

  // Check for common weak passwords
  const commonPasswords = [
    'password', '12345678', 'qwerty123', 'abc123456', 
    'password123', '123456789', 'welcome123'
  ];
  
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push('Password is too common. Please choose a stronger password');
  }

  return errors;
};

const validatePasswordChange = (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  const errors = [];

  if (!currentPassword) {
    errors.push('Current password is required');
  }

  if (!newPassword) {
    errors.push('New password is required');
  } else {
    const passwordErrors = validatePassword(newPassword);
    errors.push(...passwordErrors);
  }

  if (currentPassword && newPassword && currentPassword === newPassword) {
    errors.push('New password must be different from current password');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors
    });
  }

  next();
};

// Sanitize user input
const sanitizeInput = (req, res, next) => {
  const fieldsToSanitize = ['username', 'email', 'firstName', 'lastName', 'bio'];
  
  fieldsToSanitize.forEach(field => {
    if (req.body[field] && typeof req.body[field] === 'string') {
      // Trim whitespace
      req.body[field] = req.body[field].trim();
      
      // Remove any HTML tags (basic XSS prevention)
      req.body[field] = req.body[field].replace(/<[^>]*>/g, '');
    }
  });

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validatePassword,
  validatePasswordChange,
  sanitizeInput
};