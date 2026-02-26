import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, AlertTriangle, Zap } from 'lucide-react';

const RealitySection = () => {
  return (
    <section id="reality-check" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-6"
          >
            The Reality: The "VA" Market is Breaking
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            The days of earning a living by simply "following instructions" are ending.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: TrendingDown,
              title: "The Race to the Bottom",
              text: "Freelance marketplaces are flooded. Wages are being pushed down to $3-5/hour as thousands of new VAs enter the market daily.",
              color: "text-red-500",
              bg: "bg-red-50"
            },
            {
              icon: AlertTriangle,
              title: "AI is Replacing Tasks",
              text: "Basic data entry, transcription, and simple writing? ChatGPT does it faster and cheaper. If your job is just 'doing tasks', you are at risk.",
              color: "text-orange-500",
              bg: "bg-orange-50"
            },
            {
              icon: Zap,
              title: "The Skills Gap",
              text: "Clients don't just want 'helpers' anymore. They want problem solvers who know how to leverage AI to multiply their output.",
              color: "text-pyvot-accent-start",
              bg: "bg-purple-50"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center mb-6`}>
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealitySection;