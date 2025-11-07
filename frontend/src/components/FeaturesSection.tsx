import React from 'react';
import { motion } from 'framer-motion';
import LottieAnimation from './LottieAnimation';

// This is the individual "Bento Box" card
const FeatureCard: React.FC<{
  title: string;
  description: string;
  lottieUrl: string;
  className?: string; // To allow custom grid spans
}> = ({ title, description, lottieUrl, className = '' }) => {
  
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible" // Animates when it enters the viewport
      viewport={{ once: true, amount: 0.3 }} // Triggers once
      className={`
        p-6 rounded-2xl border border-cyan-500/20 
        bg-gray-900/50 backdrop-blur-lg 
        shadow-xl shadow-cyan-500/10
        flex flex-col
        ${className}
      `}
    >
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
      <div className="mt-4 flex justify-center items-center h-[150px]">
        <LottieAnimation animationUrl={lottieUrl} width={150} height={150} />
      </div>
    </motion.div>
  );
};

// This is the main section component
export default function FeaturesSection() {
  return (
    <section className="py-24 px-8 w-full max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">
        A Feature Set That <span className="text-cyan-400">Works for You</span>
      </h2>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard
          title="Security Scanning"
          description="Find vulnerabilities like SQL injection and unsafe configurations before they hit production."
          lottieUrl="https://lottie.host/b0b1a1a9-3079-408b-96b6-3b9101f8d486/X2b6YV2tXN.json" // Security Shield
          className="md:col-span-2" // Make this one wider
        />
        <FeatureCard
          title="Optimization Engine"
          description="Get suggestions to refactor inefficient code (e.g., O(n^2)) and improve performance."
          lottieUrl="https://lottie.host/7e997f8c-1e9b-44f2-b883-9b2512f1261a/I3uolrXG3H.json" // Rocket/Speed
        />
        <FeatureCard
          title="Documentation Generator"
          description="Instantly create JSDoc, JavaDoc, or Python docstrings for your functions."
          lottieUrl="https://lottie.host/932a30b2-10b2-4822-901d-91b3b27b4009/Nl6M5PhW3c.json" // Document
        />
        <FeatureCard
          title="Code Translator"
          description="Translate code blocks from one language to another (e.g., Python to JavaScript)."
          lottieUrl="https://lottie.host/491d9099-279c-4384-8844-01314eb916e7/NTS8iVVLsW.json" // Translate
        />
        <FeatureCard
          title="Unit Test Generator"
          description="Create boilerplate unit tests for your code to ensure reliability."
          lottieUrl="https://lottie.host/f6b21588-e90f-4e00-803a-3375f46219f7/BvYkYv8aJ7.json" // Checkmark
        />
      </div>
    </section>
  );
}