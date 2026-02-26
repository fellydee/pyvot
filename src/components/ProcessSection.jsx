import React from 'react';
import { motion } from 'framer-motion';
import { Phone, UserCheck, Rocket, Shield, CheckCircle, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

function ProcessSection() {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const steps = [
    {
      number: '1',
      icon: Phone,
      title: '30-Minute Strategy Call',
      description: 'No pitch. No pressure. Just you and us talking about what\'s actually bottlenecking your growth. We diagnose. You decide.',
    },
    {
      number: '2',
      icon: UserCheck,
      title: 'Match & Interview',
      description: 'We hand-pick 2-3 operators who fit your exact needs. You interview them. You choose. No charge until you\'re 100% confident.',
    },
    {
      number: '3',
      icon: Rocket,
      title: 'Launch & Scale',
      description: '2 weeks to start. 30 days to integrate. 60 days to see results. Your operator learns your systems, owns their role, and frees up your time.',
    },
  ];

  const guarantees = [
    {
      icon: Shield,
      title: 'Replacement Guarantee',
      description: 'If it\'s not a fit, we find someone else. No questions asked.',
    },
    {
      icon: CheckCircle,
      title: '95% Match Rate',
      description: 'We get it right the first time, 95% of the time.',
    },
  ];

  return (
    <section id="process" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-pyvot-primary mb-6">
            Thirty Minutes.{' '}
            <span className="text-pyvot-accent-start">
              That's The Call
            </span>
          </h2>
          <p className="text-xl text-pyvot-charcoal max-w-3xl mx-auto">
            No demos. No sales pitch. Just a real conversation about where you're stuck 
            and how we can help.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100 group">
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end">
                      <Icon className="text-white" size={28} />
                    </div>
                    <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end opacity-50">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-pyvot-primary mb-4">{step.title}</h3>
                  <p className="text-pyvot-charcoal leading-relaxed">{step.description}</p>
                </div>
                
                {/* Connector Arrow */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-pyvot-primary/30" size={32} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-pyvot-primary rounded-3xl p-8 md:p-12 text-white mb-16 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <DollarSign className="text-pyvot-accent-start" size={40} />
                <h3 className="text-3xl md:text-4xl font-bold">Simple Pricing</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-white/80 mb-2">Monthly Investment:</p>
                  <p className="text-4xl font-bold text-white">$2,400 - $3,200</p>
                  <p className="text-white/80 text-sm">Full-time, dedicated operator</p>
                </div>
                <div className="border-t border-white/20 pt-4">
                  <p className="text-white/80 mb-2">Annual Cost:</p>
                  <p className="text-3xl font-bold text-white">$36K - $48K</p>
                  <p className="text-sm text-white/80">
                    vs. <span className="line-through decoration-pyvot-accent-start">$120K</span> for a US-based Director of Operations
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h4 className="text-2xl font-bold mb-4">What You Get:</h4>
              <ul className="space-y-3">
                {[
                  'TESDA-certified operator',
                  'AI & automation expertise',
                  'Strategic thinking + execution',
                  'Full-time dedication',
                  'Ongoing training & support',
                  '70% cost savings vs. US hire',
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="text-pyvot-accent-start mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-pyvot-primary text-white rounded-2xl p-6 flex items-start space-x-4 shadow-lg"
              >
                <div className="bg-white/10 p-3 rounded-xl">
                  <Icon className="text-pyvot-accent-start" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{guarantee.title}</h4>
                  <p className="text-white/90">{guarantee.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button
            onClick={scrollToBooking}
            size="lg"
            className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-xl px-10 py-7 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Book Your 30-Minute Strategy Call
            <ArrowRight className="ml-2" size={24} />
          </Button>
          <p className="mt-4 text-pyvot-charcoal">
            No commitment. No credit card. Just a conversation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default ProcessSection;