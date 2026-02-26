import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const TrainingHero = () => {
  const scrollToApplication = () => {
    const element = document.getElementById('application-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1587637721784-024d2b51e1dd"
          alt="Modern workspace with laptop and coffee"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-pyvot-dark/95 via-pyvot-dark/85 to-pyvot-dark/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
            For Aspiring & Experienced VAs
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            From ₱20,000/Month to <span className="bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent">₱120,000/Month</span>.
            <br />
            Here's the Training That Gets You There.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            Stop competing for $3/hour tasks. Become an AI-Fluent Operator that premium US businesses actually need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={scrollToApplication}
              size="lg"
              className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-lg px-8 py-6 h-auto shadow-lg shadow-purple-900/20"
            >
              Apply for Next Cohort
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('reality-check').scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent border-white/30 text-white hover:bg-white/10 font-medium text-lg px-8 py-6 h-auto"
            >
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TrainingHero;