import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      // Animate the navbar sliding in
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      
      // Glassmorphism styles
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50
                 w-[95%] max-w-5xl rounded-lg border border-cyan-500/20 
                 bg-gray-900/50 p-4 shadow-lg backdrop-blur-md"
    >
      <div className="flex items-center justify-between">
        
        {/* Logo/Home Link */}
        <Link to="/" className="text-xl font-bold text-white hover:text-cyan-400 transition-colors">
          <span>🤖</span> AI Code Review
        </Link>
        
        {/* Nav Links */}
        <div className="flex items-center gap-4">
          <Link to="/review" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Features
          </Link>
          <Link to="/review" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Docs
          </Link>
          <Link 
            to="/review" 
            className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-gray-900 
                       hover:bg-cyan-400 transition-all
                       shadow-md shadow-cyan-500/20"
          >
            Go to Tool
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}