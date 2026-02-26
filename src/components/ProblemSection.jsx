import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Database, Calendar, Linkedin, Clock, FileText } from 'lucide-react';

function ProblemSection() {
  const problems = [
    { icon: Mail, text: '6 AM emails' },
    { icon: Phone, text: 'Back-to-back calls' },
    { icon: Database, text: 'CRM updates' },
    { icon: Calendar, text: 'Scheduling' },
    { icon: Linkedin, text: 'LinkedIn neglect' },
    { icon: Clock, text: '4 PM burnout' },
    { icon: FileText, text: '20 hours/week admin work' },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-pyvot-primary mb-6">
            You're doing{' '}
            <span className="text-pyvot-accent-start">$27/hour work</span>
            <br />
            when your time is worth{' '}
            <span className="bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent">
              More
            </span>
          </h2>
          <p className="text-xl text-pyvot-charcoal max-w-3xl mx-auto">
            Sound familiar? You're trapped in the weeds while your business suffers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-pyvot-primary/20"
                style={{ backgroundColor: 'rgba(108, 75, 174, 0.05)' }}
              >
                <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <p className="text-pyvot-charcoal font-semibold text-lg">{problem.text}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-pyvot-primary/5 border-2 border-pyvot-primary/20 rounded-2xl px-8 py-6">
            <p className="text-2xl md:text-3xl font-bold text-pyvot-primary">
              That's 20 hours a week you'll never get back.
            </p>
            <p className="text-pyvot-charcoal mt-2 text-lg">
              While your competitors are scaling.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProblemSection;