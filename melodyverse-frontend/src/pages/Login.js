import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Formik, Form } from 'formik';
import { FiUser, FiLock, FiMusic } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { loginSchema } from '../utils/validation';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Checkbox from '../components/ui/Checkbox';
import { APP_CONFIG, ROUTES } from '../utils/constants';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, loading } = useAuth();
  const [rememberMe, setRememberMe] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && !loading) {
      const from = location.state?.from?.pathname || ROUTES.DASHBOARD;
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, loading, navigate, location]);

  // Load remember me preference
  useEffect(() => {
    const remembered = localStorage.getItem('rememberMe') === 'true';
    setRememberMe(remembered);
  }, []);

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      await login(values, rememberMe);
      // Navigation is handled by the useEffect above
    } catch (error) {
      setSubmitting(false);
      // Handle specific field errors
      if (error.errors) {
        error.errors.forEach(err => {
          if (err.includes('Username') || err.includes('email')) {
            setFieldError('identifier', err);
          } else if (err.includes('Password')) {
            setFieldError('password', err);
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-primary px-4 sm:px-6 lg:px-8">
      <motion.div 
        className="max-w-md w-full space-y-8"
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
            Welcome back to {APP_CONFIG.NAME}
          </h2>
          <p className="mt-2 text-sm text-purple-100">
            {APP_CONFIG.TAGLINE}
          </p>
        </motion.div>

        {/* Login Form */}
        <motion.div 
          className="glass rounded-xl p-8 shadow-2xl"
          variants={itemVariants}
        >
          <Formik
            initialValues={{
              identifier: '',
              password: '',
            }}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
              <Form className="space-y-6">
                <motion.div variants={itemVariants}>
                  <Input
                    label="Username or Email"
                    name="identifier"
                    type="text"
                    icon={<FiUser />}
                    value={values.identifier}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.identifier && errors.identifier}
                    placeholder="Enter your username or email"
                    required
                    autoComplete="username"
                  />
                </motion.div>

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
                    placeholder="Enter your password"
                    showPasswordToggle
                    required
                    autoComplete="current-password"
                  />
                </motion.div>

                <motion.div 
                  className="flex items-center justify-between"
                  variants={itemVariants}
                >
                  <Checkbox
                    label="Remember me"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />

                  <Link
                    to={ROUTES.FORGOT_PASSWORD}
                    className="text-sm text-primary-200 hover:text-white transition-colors duration-200"
                  >
                    Forgot password?
                  </Link>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    size="lg"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </Button>
                </motion.div>

                <motion.div 
                  className="text-center"
                  variants={itemVariants}
                >
                  <p className="text-sm text-purple-100">
                    Don't have an account?{' '}
                    <Link
                      to={ROUTES.REGISTER}
                      className="font-medium text-white hover:text-purple-200 transition-colors duration-200"
                    >
                      Sign up for {APP_CONFIG.NAME}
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

export default Login;