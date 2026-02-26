import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';

const TimelinesSection = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-4">
            Two Timelines. One Decision.
          </h2>
          <p className="text-xl text-gray-600">Where will you be in 6 months?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Timeline A: Pain */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-2 border-red-100 bg-red-50/30 rounded-2xl p-8"
          >
            <div className="flex items-center space-x-3 mb-8">
              <XCircle className="text-red-500" size={32} />
              <h3 className="text-2xl font-bold text-red-900">You Do Nothing</h3>
            </div>
            
            <ul className="space-y-6 relative border-l-2 border-red-200 pl-8 ml-3">
              {[
                { month: "Month 1", text: "You're still drowning in email. 60 hour weeks continue." },
                { month: "Month 3", text: "Burnout sets in. You miss a key family event." },
                { month: "Month 6", text: "Revenue is flat. Competitors who delegated are passing you." }
              ].map((item, i) => (
                <li key={i} className="relative">
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-red-200 border-4 border-white"></div>
                  <span className="block text-xs font-bold text-red-500 uppercase tracking-wide mb-1">{item.month}</span>
                  <span className="text-gray-700 font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Timeline B: Growth */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-2 border-green-100 bg-green-50/30 rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center space-x-3 mb-8">
              <CheckCircle className="text-green-600" size={32} />
              <h3 className="text-2xl font-bold text-green-900">You Say Yes</h3>
            </div>
            
            <ul className="space-y-6 relative border-l-2 border-green-200 pl-8 ml-3">
              {[
                { month: "Month 1", text: "Onboarding complete. Your inbox is empty. You feel weirdly free." },
                { month: "Month 3", text: "You launch a new product line with the time you saved." },
                { month: "Month 6", text: "Revenue up 40%. You take a 4-day weekend. The business runs itself." }
              ].map((item, i) => (
                <li key={i} className="relative">
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-green-500 border-4 border-white"></div>
                  <span className="block text-xs font-bold text-green-600 uppercase tracking-wide mb-1">{item.month}</span>
                  <span className="text-gray-800 font-bold">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-gray-500">The only difference between these futures is a single phone call.</p>
        </div>
      </div>
    </section>
  );
};

export default TimelinesSection;