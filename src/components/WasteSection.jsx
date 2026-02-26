import React from 'react';
import { motion } from 'framer-motion';

const WasteSection = () => {
  return (
    <section id="waste-section" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-pyvot-primary mb-6">
              $300,000 In Waste
            </h2>
            <div className="prose prose-lg text-gray-600 space-y-4">
              <p>
                That's not a random number. That is the mathematical cost of you, the Founder, doing the work of an Admin.
              </p>
              <p>
                If your time is worth <span className="font-bold text-pyvot-charcoal">$288/hour</span> (a modest valuation for a business doing $1M+), and you spend just 20 hours a week on email, scheduling, and data entry...
              </p>
              <p className="text-xl font-bold text-pyvot-primary pt-4">
                You are setting fire to nearly $300k a year in opportunity cost.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center justify-center p-10 bg-white rounded-2xl shadow-xl border border-gray-100"
          >
            <div className="text-center">
              <span className="text-lg text-gray-500 font-medium uppercase tracking-wider">Annual Opportunity Cost</span>
              <div className="text-6xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent my-4">
                $299,520
              </div>
              <div className="w-full h-px bg-gray-200 my-6"></div>
              <p className="text-gray-600 font-medium">
                (20 hours/week × 52 weeks × $288/hour)
              </p>
            </div>
            
            <div className="mt-8 bg-red-50 text-red-700 px-6 py-4 rounded-lg font-semibold text-center">
              Are you rich enough to throw that away?
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WasteSection;