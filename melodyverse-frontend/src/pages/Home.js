import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMusic, FiPlay, FiStar, FiHeart } from 'react-icons/fi';
import Button from '../components/ui/Button';
import { APP_CONFIG, ROUTES } from '../utils/constants';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: <FiPlay className="h-8 w-8" />,
      title: "Stream Music",
      description: "Access millions of songs from your favorite artists"
    },
    {
      icon: <FiHeart className="h-8 w-8" />,
      title: "Create Playlists",
      description: "Curate your perfect playlist for every mood"
    },
    {
      icon: <FiStar className="h-8 w-8" />,
      title: "Discover New Music",
      description: "Get personalized recommendations based on your taste"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center">
                <FiMusic className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">{APP_CONFIG.NAME}</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" className="text-white hover:bg-white/20">
                  Sign In
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button variant="secondary">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={itemVariants}>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
              {APP_CONFIG.NAME}
            </h1>
            <p className="text-2xl text-purple-100 mb-4">
              {APP_CONFIG.TAGLINE}
            </p>
            <p className="text-lg text-purple-200 mb-12 max-w-2xl mx-auto">
              {APP_CONFIG.DESCRIPTION}
            </p>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to={ROUTES.REGISTER}>
              <Button size="xl" icon={<FiMusic />}>
                Start Your Journey
              </Button>
            </Link>
            <Link to={ROUTES.LOGIN}>
              <Button variant="outline" size="xl">
                Sign In
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Floating Music Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white/20"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight 
              }}
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <FiMusic className="h-8 w-8" />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="py-20 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose {APP_CONFIG.NAME}?
            </h2>
            <p className="text-xl text-purple-100">
              Experience music like never before
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-xl p-8 text-center hover:bg-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="mx-auto w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mb-6 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-purple-200">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Your Musical Journey?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Join thousands of music lovers and discover your new favorite songs today.
            </p>
            <Link to={ROUTES.REGISTER}>
              <Button size="xl" icon={<FiMusic />}>
                Create Your Free Account
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-sm border-t border-white/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-purple-200">
            © 2024 {APP_CONFIG.NAME}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;