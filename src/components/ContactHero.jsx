import React from 'react';
import { motion } from 'framer-motion';

const ContactHero = () => {
  return (
    <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1678458536113-839133647b4a"
          alt="Contact Us Background"
          className="w-full h-full object-cover"
        />
        {/* Light Overlay to ensure purple text is visible */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-pyvot-primary mb-4 leading-tight">
            Contact Us
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-gray-700 max-w-3xl mx-auto">
            We are here to help!
          </p>
          <div className="mt-8 w-24 h-1 bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end mx-auto rounded-full" />
        </motion.div>
      </div>
    </div>
  );
};

export default ContactHero;