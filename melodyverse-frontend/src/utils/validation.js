import * as Yup from 'yup';

// Common validation patterns
export const validationPatterns = {
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  username: /^[a-zA-Z0-9_]+$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
};

// Login validation schema
export const loginSchema = Yup.object({
  identifier: Yup.string()
    .required('Username or email is required')
    .min(3, 'Username or email must be at least 3 characters')
    .max(50, 'Username or email cannot exceed 50 characters'),
  password: Yup.string()
    .required('Password is required')
    .min(1, 'Password is required'),
});

// Registration validation schema
export const registrationSchema = Yup.object({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username cannot exceed 30 characters')
    .matches(
      validationPatterns.username,
      'Username can only contain letters, numbers, and underscores'
    ),
  email: Yup.string()
    .required('Email is required')
    .matches(validationPatterns.email, 'Please enter a valid email address'),
  firstName: Yup.string()
    .required('First name is required')
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters')
    .trim(),
  lastName: Yup.string()
    .required('Last name is required')
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim(),
  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password cannot exceed 128 characters')
    .matches(/(?=.*[a-z])/, 'Password must contain at least one lowercase letter')
    .matches(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
    .matches(/(?=.*\d)/, 'Password must contain at least one number')
    .matches(/(?=.*[@$!%*?&])/, 'Password must contain at least one special character (@$!%*?&)')
    .test('not-common', 'Password is too common. Please choose a stronger password', (value) => {
      const commonPasswords = [
        'password', '12345678', 'qwerty123', 'abc123456',
        'password123', '123456789', 'welcome123'
      ];
      return !commonPasswords.includes(value?.toLowerCase());
    }),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
  bio: Yup.string()
    .max(500, 'Bio cannot exceed 500 characters')
    .nullable(),
  termsAccepted: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions'),
});

// Password change validation schema
export const passwordChangeSchema = Yup.object({
  currentPassword: Yup.string()
    .required('Current password is required'),
  newPassword: Yup.string()
    .required('New password is required')
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password cannot exceed 128 characters')
    .matches(/(?=.*[a-z])/, 'Password must contain at least one lowercase letter')
    .matches(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
    .matches(/(?=.*\d)/, 'Password must contain at least one number')
    .matches(/(?=.*[@$!%*?&])/, 'Password must contain at least one special character (@$!%*?&)')
    .test('different', 'New password must be different from current password', function(value) {
      return value !== this.parent.currentPassword;
    }),
  confirmNewPassword: Yup.string()
    .required('Please confirm your new password')
    .oneOf([Yup.ref('newPassword')], 'Passwords must match'),
});

// Profile update validation schema
export const profileUpdateSchema = Yup.object({
  firstName: Yup.string()
    .required('First name is required')
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters')
    .trim(),
  lastName: Yup.string()
    .required('Last name is required')
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim(),
  bio: Yup.string()
    .max(500, 'Bio cannot exceed 500 characters')
    .nullable(),
});

// Password strength checker
export const checkPasswordStrength = (password) => {
  if (!password) return { score: 0, text: 'Enter a password', color: 'gray' };

  let score = 0;
  const checks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&]/.test(password),
    notCommon: !['password', '12345678', 'qwerty123'].includes(password.toLowerCase()),
  };

  score = Object.values(checks).filter(Boolean).length;

  if (score <= 2) return { score, text: 'Weak', color: 'red' };
  if (score <= 4) return { score, text: 'Medium', color: 'yellow' };
  return { score, text: 'Strong', color: 'green' };
};

// Form field helpers
export const getFieldError = (formik, fieldName) => {
  return formik.touched[fieldName] && formik.errors[fieldName];
};

export const getFieldProps = (formik, fieldName) => {
  return {
    name: fieldName,
    value: formik.values[fieldName] || '',
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
  };
};