import React from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function ServicesHero() {
  const scrollToBooking = () => {
    const element = document.getElementById('intake-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1651009188116-bb5f80eaf6aa"
          alt="Focused professional working efficiently with modern technology"
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: 'rgba(60, 40, 90, 0.4)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-xl">
            Everything That's Drowning You.{' '}
            <span className="bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent">
              Handled.
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-xl sm:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-md">
            From complex project management to daily admin warfare. Your AI-trained operator is ready to take over the tasks you shouldn't be doing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            onClick={scrollToBooking}
            size="lg"
            className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-lg px-8 py-6 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Book a 30-Minute Strategy Call
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 text-base text-white/90 font-medium"
        >
          No pitch. No pressure. We tell you straight if it's a fit.
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesHero;