import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';

const PublicRoute = ({ children, redirectTo = ROUTES.DASHBOARD }) => {
  const { isAuthenticated, loading } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect authenticated users away from public routes (like login/signup)
  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  // Return the public component
  return children;
};

export default PublicRoute;