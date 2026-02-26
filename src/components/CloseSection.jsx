import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

function CloseSection() {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1665659964378-cbccc8a6d429"
          alt="Business owner reflecting on growth opportunities"
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: 'rgba(60, 40, 90, 0.4)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pyvot-dark/80 to-pyvot-dark/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-tight drop-shadow-lg">
            Every business owner who works with us
            <br />
            says the same thing
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent font-bold mb-12 italic">
            "I should have done this two years ago."
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6 mb-12"
        >
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            It's 11 PM on a Sunday. You're catching up on emails. Again. 
            You know this isn't sustainable.
          </p>
          
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            You didn't build your business to spend 20 hours a week doing $25/hour work.
          </p>
          
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Imagine: A trained operator handling your CRM, scheduling, follow-ups, and admin. 
            Proactively. Strategically. Without you lifting a finger.
          </p>
          
          <p className="text-xl md:text-2xl text-pyvot-accent-end font-semibold leading-relaxed max-w-3xl mx-auto">
            That's not a dream. That's what happens when you make one 30-minute call.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <Button
            onClick={scrollToBooking}
            size="lg"
            className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-xl px-12 py-8 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Book Your 30-Minute Strategy Call
            <ArrowRight className="ml-3" size={24} />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="border-t border-white/20 pt-8"
        >
          <p className="text-xl text-white/80 mb-4">
            Talk soon.
          </p>
          <p className="text-2xl font-semibold text-white">
            — The Pyvot Team
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default CloseSection;