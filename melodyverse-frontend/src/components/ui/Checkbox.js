import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

const Checkbox = ({ 
  label, 
  checked, 
  onChange, 
  error,
  required = false,
  className = '',
  ...props 
}) => {
  return (
    <div className={`relative ${className}`}>
      <label className="flex items-start space-x-3 cursor-pointer">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="sr-only"
            {...props}
          />
          <motion.div
            className={`
              w-5 h-5 border-2 rounded flex items-center justify-center transition-all duration-200
              ${checked 
                ? 'bg-primary-600 border-primary-600' 
                : 'bg-white border-gray-300 hover:border-gray-400'
              }
              ${error ? 'border-red-300' : ''}
            `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {checked && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <FiCheck className="w-3 h-3 text-white" />
              </motion.div>
            )}
          </motion.div>
        </div>
        
        <div className="flex-1">
          <span className={`text-sm ${error ? 'text-red-700' : 'text-gray-700'}`}>
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-sm text-red-600"
            >
              {error}
            </motion.p>
          )}
        </div>
      </label>
    </div>
  );
};

export default Checkbox;