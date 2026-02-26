import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Award, DollarSign, Users } from 'lucide-react';

function DifferentiatorSection() {
  const differentiators = [
    {
      icon: GraduationCap,
      title: '25-Day Intensive Bootcamp',
      description: 'AI fluency, automation systems, CRM architecture, API integration, and data security. Not just training—transformation.',
    },
    {
      icon: Target,
      title: 'Top 1-3% Acceptance Rate',
      description: 'We don\'t hire fast. We hire right. Only the sharpest, most driven operators make it through our selection process.',
    },
    {
      icon: Award,
      title: 'TESDA-Certified Excellence',
      description: 'Government-certified training standards. Real credentials, not just claims. Your operator comes with proof.',
    },
    {
      icon: DollarSign,
      title: 'Director-Level Quality at 70% Less',
      description: '$36K/year for skills that would cost you $120K in the US. Same strategic thinking. Fraction of the cost.',
    },
    {
      icon: Users,
      title: 'Strategic Staffing, Not Outsourcing',
      description: 'This isn\'t a call center. Your operator becomes part of your team—learning your business, owning outcomes.',
    },
  ];

  return (
    <section id="differentiators" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1681184025442-1517cb9319c1"
          alt="Professional training environment with modern technology"
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: 'rgba(60, 40, 90, 0.4)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            We Train{' '}
            <span className="bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent">
              AI-Fluent Operators
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto font-medium">
            Not just virtual assistants. Strategic operators who think like Directors 
            and execute like machines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg group hover:border-pyvot-primary border-2 border-transparent transition-all duration-300"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-pyvot-primary mb-3">{item.title}</h3>
                <p className="text-pyvot-charcoal leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end rounded-2xl px-8 py-4 shadow-xl">
            <p className="text-2xl md:text-3xl font-bold text-white">
              500+ placements. 18+ month average tenure. 95% match rate.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default DifferentiatorSection;