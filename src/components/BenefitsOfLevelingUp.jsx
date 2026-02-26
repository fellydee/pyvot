import React from 'react';
import { motion } from 'framer-motion';
import { Layout, ShieldCheck, TrendingUp, Sun, Globe } from 'lucide-react';

const BenefitsOfLevelingUp = () => {
  const benefits = [
    {
      icon: Layout,
      title: "Flexibility & Autonomy",
      desc: "Stop trading hours for dollars. When you deliver results, clients care about the output, not the timestamp on your clock."
    },
    {
      icon: ShieldCheck,
      title: "Job Security",
      desc: "Task-doers get replaced by AI. System-builders become the ones controlling the AI. You become the pilot, not the passenger."
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      desc: "Move from 'Assistant' to 'Operations Manager' to 'Chief of Staff'. Build a resume that opens doors at Fortune 500 companies."
    },
    {
      icon: Sun,
      title: "Work-Life Balance",
      desc: "Efficiency buys you time. An Operator can do in 4 hours what a VA does in 8. That creates space for your actual life."
    },
    {
      icon: Globe,
      title: "Remote Work Freedom",
      desc: "Work with top-tier US founders without leaving your home. Earn globally competitive rates while living locally."
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-6">
          Life Beyond "Commodity Work"
        </h2>
        <p className="text-xl text-gray-600">
          Moving from a generalist VA to a strategic partner doesn't just change your bank account. 
          It changes your entire relationship with work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-pyvot-accent-start hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-pyvot-primary mb-6">
              <benefit.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              {benefit.desc}
            </p>
          </motion.div>
        ))}
        
        {/* Call to Action Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-pyvot-dark p-8 rounded-xl shadow-lg flex flex-col justify-center items-center text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Level Up?</h3>
          <p className="text-white/70 mb-0">
            The path is clear. The only missing piece is your decision to start.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default BenefitsOfLevelingUp;