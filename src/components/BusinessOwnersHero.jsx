import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BusinessOwnersHero = () => {
  const scrollToWaste = () => {
    const element = document.getElementById('waste-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1569098644581-b97f9c091fa8"
          alt="Business Executive Looking at City"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pyvot-dark/90 via-pyvot-dark/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Picture This.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end">
                Tuesday Morning.
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-lg md:text-xl text-white/90 leading-relaxed mb-10"
          >
            <p>
              It's 6:00 AM. You open your inbox. But instead of the usual 47 unread fires to put out, you see... nothing.
            </p>
            <p>
              Your schedule? Cleared of the $20/hour admin work that's been drowning you for years. Your leads? Already contacted. Your CRM? Updated.
            </p>
            <p className="font-semibold text-white">
              You sit down with your coffee and do the one thing you actually started this business to do: Build.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button
              onClick={scrollToWaste}
              size="lg"
              className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              See What Changes
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BusinessOwnersHero;