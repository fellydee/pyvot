import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, ShieldCheck, CheckCheck, Users2 } from 'lucide-react';

const ObjectionSection = () => {
  const badges = [
    {
      icon: Users2,
      title: "18+ Month Tenure",
      desc: "Our operators stay. We build careers, not gigs."
    },
    {
      icon: CheckCheck,
      title: "95% Match Rate",
      desc: "We don't guess. We engineer the fit based on personality and skill."
    },
    {
      icon: RefreshCw,
      title: "Replacement Guarantee",
      desc: "If it's not a fit in the first 30 days, we replace them for free. Zero risk."
    },
    {
      icon: ShieldCheck,
      title: "Ongoing Training",
      desc: "Our Pyvot Academy keeps their skills sharp long after they're hired."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-6">
            You've Been Burned. We Know.
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            "I hired a VA once and spent more time managing them than doing the work." 
            We hear this every day. That's why we built Pyvot differently.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-md border-b-4 border-pyvot-primary hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center text-pyvot-primary mb-6 mx-auto">
                <badge.icon size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 text-center mb-3">{badge.title}</h3>
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                {badge.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ObjectionSection;