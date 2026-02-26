import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search, Users, Rocket, BarChart2, RefreshCw } from 'lucide-react';

const PlacementPipelineVA = () => {
  const steps = [
    {
      title: "Profile Creation",
      description: "We build your 'Operator Profile' highlighting elite skills.",
      icon: UserPlus
    },
    {
      title: "Client Matching",
      description: "We pitch you to our network of 500+ US founders.",
      icon: Search
    },
    {
      title: "Two-Way Interviews",
      description: "You interview the client too. Ensure a good fit.",
      icon: Users
    },
    {
      title: "Onboarding Support",
      description: "Pyvot Success Manager guides your first 30 days.",
      icon: Rocket
    },
    {
      title: "Account Management",
      description: "We handle billing & contracts. You focus on work.",
      icon: BarChart2
    },
    {
      title: "Redeployment Guarantee",
      description: "If a contract ends, you're first in line for next role.",
      icon: RefreshCw
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
      {/* Visual connection line for desktop - simplified */}
      <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
      
      {steps.map((step, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all relative z-10"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-pyvot-primary to-purple-800 rounded-lg flex items-center justify-center text-white mb-4 shadow-md mx-auto sm:mx-0">
            <step.icon size={24} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 text-center sm:text-left">{step.title}</h3>
          <p className="text-sm text-gray-600 text-center sm:text-left leading-relaxed">
            {step.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default PlacementPipelineVA;