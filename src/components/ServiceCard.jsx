import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const ServiceCard = ({ category, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = category.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
    >
      <div 
        className="p-6 cursor-pointer flex items-start justify-between"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 mt-1">
            <div className="p-3 rounded-lg bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end text-white shadow-md">
              <Icon size={24} />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-pyvot-primary mb-2">{category.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{category.description}</p>
          </div>
        </div>
        <button 
          className="text-gray-400 hover:text-pyvot-primary transition-colors mt-1"
          aria-label={isExpanded ? "Collapse details" : "Expand details"}
        >
          {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-gray-50/50"
          >
            <div className="px-6 pb-6 pt-2">
              <div className="h-px w-full bg-gray-100 mb-4" />
              <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                Services Included:
              </h4>
              <ul className="grid grid-cols-1 gap-2">
                {category.services.map((service, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    <span className="text-pyvot-accent-start mr-2 mt-1">•</span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ServiceCard;