import React from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-950 transition-colors duration-300"
    >
      {children}
    </motion.main>
  );
};

export default Layout;
