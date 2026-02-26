import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

const CareerProgressionComparison = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Tier 1: Task Executors */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-8 border border-gray-200"
        >
          <div className="flex items-center space-x-3 mb-6 border-b border-gray-200 pb-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">1</div>
            <h3 className="text-xl font-bold text-gray-700">Task Executors</h3>
          </div>
          
          <ul className="space-y-4">
            {[
              "Follow checklists and procedures",
              "Execute single, isolated tasks",
              "Wait for instructions to act",
              "Easily replaceable by software or cheaper labor",
              "Limited income growth potential",
              "No career progression path"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-600">
                <XCircle className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tier 2: AI-Fluent Operators */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 border-2 border-pyvot-primary shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pyvot-accent-start/20 to-transparent rounded-bl-full"></div>
          
          <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-pyvot-primary flex items-center justify-center text-white font-bold">2</div>
            <h3 className="text-xl font-bold text-pyvot-primary">AI-Fluent Operators</h3>
          </div>
          
          <ul className="space-y-4 relative z-10">
            {[
              "Build systems and workflows",
              "Manage outcomes, not just tasks",
              "Proactively identify and solve problems",
              "Leverage AI to multiply output 10x",
              "Significant income growth potential",
              "Clear career progression path"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-pyvot-accent-start mr-3 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center max-w-3xl mx-auto"
      >
        <h4 className="text-2xl font-bold text-gray-900 mb-4">
          The difference isn't talent. It's training.
        </h4>
        <p className="text-lg text-gray-600 leading-relaxed">
          Most VAs stay in Tier 1 because they haven't been taught how to think like an operator. 
          <span className="font-bold text-pyvot-primary block mt-2">
            When you can do that, the market dynamics completely change.
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default CareerProgressionComparison;