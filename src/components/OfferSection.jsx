import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, UserCheck, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OfferSection = () => {
  const scrollToBooking = () => {
     // Assuming booking ID is usually at the bottom or handled by header, 
     // but for this specific request we might link to an external cal or anchor.
     // For now, let's use the anchor if it exists or just console log.
     // Since this is a new page, let's assume we want to scroll to a generic contact/booking area.
     // However, the prompt says "Book Your 15-Minute Strategy Call". 
     // We'll treat the button as the primary action.
     const element = document.getElementById('close-section');
     if(element) element.scrollIntoView({ behavior: 'smooth'});
  };

  const steps = [
    { icon: Phone, title: "Step 1: The Call", desc: "No sales pitch. Just a strategy audit to see if you're ready for an operator." },
    { icon: UserCheck, title: "Step 2: The Match", desc: "We handpick 3 candidates from our top 1% based on your personality and stack." },
    { icon: Play, title: "Step 3: The Launch", desc: "They start. We handle the paperwork, payroll, and ongoing training." }
  ];

  return (
    <section className="py-20 md:py-28 bg-pyvot-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Fifteen Minutes. That's The Call.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end opacity-50"></div>
              <div className="text-6xl font-black text-white/5 absolute top-4 right-4">{index + 1}</div>
              
              <div className="mb-6 text-pyvot-accent-start">
                <step.icon size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/70 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 max-w-4xl mx-auto shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 rounded-bl-full z-0 opacity-20"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-pyvot-dark">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Transparent Pricing</h3>
              <div className="text-4xl md:text-5xl font-black text-pyvot-primary mb-2">
                $2,400 - $3,200
                <span className="text-xl text-gray-500 font-medium"> / month</span>
              </div>
              <p className="text-gray-600">All-inclusive. No hidden fees. Cancel anytime.</p>
              
              <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-bold">
                  95% Match Rate
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-bold">
                  Replacement Guarantee
                </span>
              </div>
            </div>

            <div className="flex-shrink-0">
              <Button
                onClick={scrollToBooking}
                size="lg"
                className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
              >
                Book Your Strategy Call
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OfferSection;