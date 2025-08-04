import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMusic, FiUser, FiCalendar, FiClock, FiSettings, FiLogOut, FiEdit3 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { protectedAPI } from '../services/api';
import Button from '../components/ui/Button';
import { APP_CONFIG } from '../utils/constants';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const response = await protectedAPI.getDashboard();
      setDashboardData(response);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3 }
    },
    hover: { 
      scale: 1.02,
      y: -5,
      transition: { duration: 0.2 }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-white border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Header */}
      <motion.header 
        className="bg-white/10 backdrop-blur-sm border-b border-white/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center">
                <FiMusic className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{APP_CONFIG.NAME}</h1>
                <p className="text-purple-200 text-sm">{APP_CONFIG.TAGLINE}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white font-medium">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-purple-200 text-sm">@{user?.username}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                icon={<FiLogOut />}
                onClick={handleLogout}
                className="text-white hover:bg-white/20"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Welcome Section */}
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Welcome back, {user?.firstName}! 🎵
            </h2>
            <p className="text-xl text-purple-100">
              Ready to dive into your musical universe?
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <motion.div
              variants={cardVariants}
              whileHover="hover"
              className="glass rounded-xl p-6 text-center"
            >
              <div className="mx-auto w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center mb-4">
                <FiUser className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Profile</h3>
              <p className="text-purple-200 text-sm">
                {dashboardData?.stats?.profileCompletion || 0}% complete
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover="hover"
              className="glass rounded-xl p-6 text-center"
            >
              <div className="mx-auto w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mb-4">
                <FiCalendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Member Since</h3>
              <p className="text-purple-200 text-sm">
                {dashboardData?.stats?.accountCreated 
                  ? new Date(dashboardData.stats.accountCreated).toLocaleDateString()
                  : 'Today'
                }
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover="hover"
              className="glass rounded-xl p-6 text-center"
            >
              <div className="mx-auto w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <FiClock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Last Login</h3>
              <p className="text-purple-200 text-sm">
                {dashboardData?.stats?.lastLogin 
                  ? new Date(dashboardData.stats.lastLogin).toLocaleDateString()
                  : 'Today'
                }
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover="hover"
              className="glass rounded-xl p-6 text-center"
            >
              <div className="mx-auto w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center mb-4">
                <FiSettings className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Account Status</h3>
              <p className="text-purple-200 text-sm">
                {dashboardData?.stats?.isVerified ? 'Verified' : 'Active'}
              </p>
            </motion.div>
          </motion.div>

          {/* User Profile Card */}
          <motion.div variants={itemVariants}>
            <div className="glass rounded-xl p-8">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Your Profile</h3>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<FiEdit3 />}
                  className="bg-white/20 text-white hover:bg-white/30"
                >
                  Edit Profile
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-purple-200 mb-1">
                      Full Name
                    </label>
                    <p className="text-white text-lg">
                      {user?.firstName} {user?.lastName}
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-purple-200 mb-1">
                      Username
                    </label>
                    <p className="text-white text-lg">@{user?.username}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-purple-200 mb-1">
                      Email
                    </label>
                    <p className="text-white text-lg">{user?.email}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-1">
                    Bio
                  </label>
                  <div className="bg-white/10 rounded-lg p-4 min-h-[120px]">
                    <p className="text-white">
                      {user?.bio || 'No bio added yet. Tell us about your musical taste!'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants}>
            <div className="glass rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="secondary"
                  fullWidth
                  icon={<FiUser />}
                  className="bg-white/20 text-white hover:bg-white/30"
                >
                  Update Profile
                </Button>
                <Button
                  variant="secondary"
                  fullWidth
                  icon={<FiSettings />}
                  className="bg-white/20 text-white hover:bg-white/30"
                >
                  Account Settings
                </Button>
                <Button
                  variant="secondary"
                  fullWidth
                  icon={<FiMusic />}
                  className="bg-white/20 text-white hover:bg-white/30"
                >
                  Explore Music
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;