import React from 'react';
import { motion } from 'framer-motion';
import { User, Users, MessageSquare, HeartHandshake as Handshake, BarChart3, RefreshCw } from 'lucide-react';
import PlacementStep from './PlacementStep';

const PlacementPipelineSection = () => {
  const steps = [
    {
      title: "Profile Creation",
      description: "We help craft your 'Operator Profile' highlighting your new specialized skills, not just your work history.",
      icon: User
    },
    {
      title: "Client Matching",
      description: "Our sales team actively pitches you to our network of 500+ US founders and CEOs based on fit.",
      icon: Users
    },
    {
      title: "Mutual Interview",
      description: "You interview the client too. We ensure you're paired with a leader you respect and can learn from.",
      icon: MessageSquare
    },
    {
      title: "Supported Onboarding",
      description: "Your first 30 days are guided by a Pyvot Success Manager to ensure smooth integration.",
      icon: Handshake
    },
    {
      title: "Account Management",
      description: "We handle the billing, contracts, and uncomfortable conversations so you can focus on work.",
      icon: BarChart3
    },
    {
      title: "Redeployment Promise",
      description: "If a client contract ends unexpectedly, you're first in line for our next available role.",
      icon: RefreshCw
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-pyvot-primary blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-pyvot-accent-start blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-6"
          >
            What Happens After Training?
          </motion.h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are not just a school. We are a talent agency. Our goal is to place 100% of our certified graduates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <PlacementStep key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlacementPipelineSection;