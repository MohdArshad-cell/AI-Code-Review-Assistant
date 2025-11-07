import React from 'react';
import { Link } from 'react-router-dom';
// Import 'type Variants' from framer-motion
import { motion, type Variants } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroGraphic from '../components/HeroGraphic';
import FeaturesSection from '../components/FeaturesSection';

export default function HomePage() {
  
  // Add the 'Variants' type to your constants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    // Use min-h-screen to allow scrolling
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      
      {/* Hero Section */}
      {/* Add h-screen here to make the hero fill the first viewport */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 items-center 
                       justify-center text-white pt-20 px-8 
                       h-screen">
        
        {/* Left Side: Animated Text */}
        <motion.div 
          className="flex flex-col gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-white leading-tight"
            variants={itemVariants}
          >
            Write <span className="text-cyan-400">Secure, Efficient</span>
            <br />
            Code. Instantly.
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-300 max-w-lg"
            variants={itemVariants}
          >
            Our AI-powered assistant goes beyond simple linting. Get deep analysis on
            security, performance, documentation, and even translate code.
          </motion.p>
          
          <motion.div variants={itemVariants}>
            <Link 
              to="/review" 
              className="mt-4 inline-block rounded-md bg-cyan-500 px-8 py-3 text-lg font-medium text-gray-900 
                         transition-all hover:bg-cyan-400
                         shadow-lg shadow-cyan-500/30"
            >
              Start Reviewing for Free
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Side: 3D Graphic */}
        <motion.div 
          className="w-full h-full min-h-[300px] md:min-h-0"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <HeroGraphic />
        </motion.div>
      </main>

      {/* Features Section */}
      <FeaturesSection />

    </div>
  );
}