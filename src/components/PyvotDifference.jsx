import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Award, TrendingUp, Clock } from 'lucide-react';

function PyvotDifference() {
  const differentiators = [
    {
      icon: Brain,
      text: "AI-Trained: 25-Day Intensive Bootcamp covering automation, security, and strategic thinking.",
    },
    {
      icon: Award,
      text: "TESDA-Certified: Verified skills backed by government certification standards.",
    },
    {
      icon: TrendingUp,
      text: "Top 1-3% Selection: We filter thousands to find the few who actually execute.",
    },
    {
      icon: Clock,
      text: "18+ Month Average Tenure: Long-term partners, not gig workers.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-12"
        >
          Why These Operators Are Different
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start p-6 rounded-xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="p-3 rounded-full bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end text-white shadow-sm">
                    <Icon size={24} />
                  </div>
                </div>
                <p className="text-lg text-pyvot-charcoal font-medium leading-relaxed">
                  {diff.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PyvotDifference;