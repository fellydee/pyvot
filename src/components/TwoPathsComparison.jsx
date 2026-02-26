import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, XCircle, CheckCircle } from 'lucide-react';

const TwoPathsComparison = () => {
  return (
    <div className="relative">
      {/* Central Stem */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-200 text-gray-500 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wide">
          You Are Here
        </div>
      </div>
      
      <div className="flex justify-center mb-8">
        <ArrowDown size={32} className="text-gray-300 animate-bounce" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        {/* Path 1: Status Quo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-8 border-2 border-transparent hover:border-gray-200 transition-colors"
        >
          <div className="flex items-center space-x-3 mb-6">
            <XCircle className="text-gray-400" size={28} />
            <h3 className="text-2xl font-bold text-gray-700">Option 1: The Race to the Bottom</h3>
          </div>
          <p className="text-gray-600 mb-6 italic">"I'll figure it out on my own."</p>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-gray-400 mr-2 mt-1">•</span>
              <span className="text-gray-600">Compete on price against thousands of others.</span>
            </li>
            <li className="flex items-start">
              <span className="text-gray-400 mr-2 mt-1">•</span>
              <span className="text-gray-600">Remain vulnerable to AI replacing your manual tasks.</span>
            </li>
            <li className="flex items-start">
              <span className="text-gray-400 mr-2 mt-1">•</span>
              <span className="text-gray-600">Hit an income ceiling with no clear way to break through.</span>
            </li>
            <li className="flex items-start">
              <span className="text-gray-400 mr-2 mt-1">•</span>
              <span className="text-gray-600">Constantly hunting for new clients who treat you like a number.</span>
            </li>
          </ul>
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <div className="text-sm font-bold text-gray-500 uppercase">Outcome</div>
            <div className="text-lg font-bold text-gray-800">Stagnation & Burnout</div>
          </div>
        </motion.div>

        {/* Path 2: Growth */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 border-2 border-pyvot-primary shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-pyvot-accent-start to-transparent opacity-20"></div>
          
          <div className="flex items-center space-x-3 mb-6">
            <CheckCircle className="text-pyvot-primary" size={28} />
            <h3 className="text-2xl font-bold text-pyvot-primary">Option 2: Strategic Partnership</h3>
          </div>
          <p className="text-gray-600 mb-6 italic">"I'm ready to become an Operator."</p>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-pyvot-accent-start mr-2 mt-1">✓</span>
              <span className="text-gray-800 font-medium">Build career capital that makes you irreplaceable.</span>
            </li>
            <li className="flex items-start">
              <span className="text-pyvot-accent-start mr-2 mt-1">✓</span>
              <span className="text-gray-800 font-medium">Use AI to multiply your effectiveness and value.</span>
            </li>
            <li className="flex items-start">
              <span className="text-pyvot-accent-start mr-2 mt-1">✓</span>
              <span className="text-gray-800 font-medium">Gain the skills to lead operations, not just follow orders.</span>
            </li>
            <li className="flex items-start">
              <span className="text-pyvot-accent-start mr-2 mt-1">✓</span>
              <span className="text-gray-800 font-medium">Build long-term, high-trust relationships with founders.</span>
            </li>
          </ul>
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <div className="text-sm font-bold text-pyvot-primary uppercase">Outcome</div>
            <div className="text-lg font-bold text-gray-900">Career Freedom & Growth</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TwoPathsComparison;