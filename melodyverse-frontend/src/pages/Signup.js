import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Formik, Form } from 'formik';
import { FiUser, FiMail, FiLock, FiMusic, FiFileText } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { registrationSchema } from '../utils/validation';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Checkbox from '../components/ui/Checkbox';
import { APP_CONFIG, ROUTES } from '../utils/constants';

const Signup = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated, loading } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      await register(values);
      // Redirect to dashboard (handled by auth context)
    } catch (error) {
      setSubmitting(false);
      // Handle specific field errors
      if (error.errors) {
        error.errors.forEach(err => {
          const errorLower = err.toLowerCase();
          if (errorLower.includes('username')) {
            setFieldError('username', err);
          } else if (errorLower.includes('email')) {
            setFieldError('email', err);
          } else if (errorLower.includes('password')) {
            setFieldError('password', err);
          } else if (errorLower.includes('first name')) {
            setFieldError('firstName', err);
          } else if (errorLower.includes('last name')) {
            setFieldError('lastName', err);
          }
        });
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-primary px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        className="max-w-2xl w-full space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div 
          className="text-center"
          variants={itemVariants}
        >
          <motion.div 
            className="mx-auto h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-xl"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ duration: 0.3 }}
          >
            <FiMusic className="h-10 w-10 text-primary-600" />
          </motion.div>
          <h2 className="mt-6 text-3xl font-bold text-white">
            Join {APP_CONFIG.NAME}
          </h2>
          <p className="mt-2 text-sm text-purple-100">
            Create your account and start your musical journey
          </p>
        </motion.div>

        {/* Signup Form */}
        <motion.div 
          className="glass rounded-xl p-8 shadow-2xl"
          variants={itemVariants}
        >
          <Formik
            initialValues={{
              username: '',
              email: '',
              firstName: '',
              lastName: '',
              password: '',
              confirmPassword: '',
              bio: '',
              termsAccepted: false,
            }}
            validationSchema={registrationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, handleChange, handleBlur, setFieldValue, isSubmitting }) => (
              <Form className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div variants={itemVariants}>
                    <Input
                      label="First Name"
                      name="firstName"
                      type="text"
                      icon={<FiUser />}
                      value={values.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.firstName && errors.firstName}
                      placeholder="John"
                      required
                      autoComplete="given-name"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Input
                      label="Last Name"
                      name="lastName"
                      type="text"
                      icon={<FiUser />}
                      value={values.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.lastName && errors.lastName}
                      placeholder="Doe"
                      required
                      autoComplete="family-name"
                    />
                  </motion.div>
                </div>

                {/* Username and Email */}
                <motion.div variants={itemVariants}>
                  <Input
                    label="Username"
                    name="username"
                    type="text"
                    icon={<FiUser />}
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.username && errors.username}
                    placeholder="johndoe123"
                    required
                    autoComplete="username"
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    icon={<FiMail />}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && errors.email}
                    placeholder="john@example.com"
                    required
                    autoComplete="email"
                  />
                </motion.div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div variants={itemVariants}>
                    <Input
                      label="Password"
                      name="password"
                      type="password"
                      icon={<FiLock />}
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.password && errors.password}
                      placeholder="Enter password"
                      showPasswordToggle
                      required
                      autoComplete="new-password"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Input
                      label="Confirm Password"
                      name="confirmPassword"
                      type="password"
                      icon={<FiLock />}
                      value={values.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.confirmPassword && errors.confirmPassword}
                      placeholder="Confirm password"
                      showPasswordToggle
                      required
                      autoComplete="new-password"
                    />
                  </motion.div>
                </div>

                {/* Bio Field (Optional) */}
                <motion.div variants={itemVariants}>
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <FiFileText className="h-5 w-5 text-gray-400" />
                      </div>
                      <textarea
                        name="bio"
                        rows={3}
                        className={`
                          w-full pl-12 pr-4 py-3 border rounded-lg transition-all duration-200 
                          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                          border-gray-300 bg-white hover:border-gray-400 resize-none
                        `}
                        placeholder="Tell us a bit about yourself and your musical taste..."
                        value={values.bio}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        maxLength={500}
                      />
                    </div>
                    <div className="mt-1 text-xs text-gray-500 text-right">
                      {values.bio.length}/500 characters
                    </div>
                    {touched.bio && errors.bio && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-sm text-red-600"
                      >
                        {errors.bio}
                      </motion.p>
                    )}
                  </div>
                </motion.div>

                {/* Terms and Conditions */}
                <motion.div variants={itemVariants}>
                  <Checkbox
                    label={
                      <span>
                        I agree to the{' '}
                        <Link 
                          to="/terms" 
                          className="text-primary-600 hover:text-primary-700 underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Terms and Conditions
                        </Link>
                        {' '}and{' '}
                        <Link 
                          to="/privacy" 
                          className="text-primary-600 hover:text-primary-700 underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Privacy Policy
                        </Link>
                      </span>
                    }
                    checked={values.termsAccepted}
                    onChange={(e) => setFieldValue('termsAccepted', e.target.checked)}
                    error={touched.termsAccepted && errors.termsAccepted}
                    required
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting || !values.termsAccepted}
                    size="lg"
                  >
                    {isSubmitting ? 'Creating account...' : 'Create Account'}
                  </Button>
                </motion.div>

                <motion.div 
                  className="text-center"
                  variants={itemVariants}
                >
                  <p className="text-sm text-purple-100">
                    Already have an account?{' '}
                    <Link
                      to={ROUTES.LOGIN}
                      className="font-medium text-white hover:text-purple-200 transition-colors duration-200"
                    >
                      Sign in to {APP_CONFIG.NAME}
                    </Link>
                  </p>
                </motion.div>
              </Form>
            )}
          </Formik>
        </motion.div>

        {/* Footer */}
        <motion.div 
          className="text-center"
          variants={itemVariants}
        >
          <p className="text-xs text-purple-200">
            © 2024 {APP_CONFIG.NAME}. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Signup;