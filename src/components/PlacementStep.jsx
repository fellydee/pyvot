import React from 'react';
import { motion } from 'framer-motion';

const PlacementStep = ({ step, index }) => {
  const Icon = step.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="relative flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 z-10 hover:shadow-md transition-all duration-300"
    >
      <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end flex items-center justify-center text-white font-bold text-sm shadow-md">
        {index + 1}
      </div>
      
      <div className="mb-4 p-4 rounded-full bg-indigo-50 text-pyvot-primary">
        <Icon size={32} />
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
    </motion.div>
  );
};

export default PlacementStep;