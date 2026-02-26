import React from 'react';
import { motion } from 'framer-motion';
import IncomeComparisonTable from './IncomeComparisonTable';
import { ArrowRight } from 'lucide-react';

const OpportunitySection = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-6"
          >
            The Opportunity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            The market isn't disappearing—it's splitting. While traditional VAs struggle, AI-Enabled Operators are in higher demand than ever.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <IncomeComparisonTable />
        </motion.div>

        <div className="mt-12 text-center">
          <p className="text-lg md:text-xl font-medium text-gray-700 flex flex-col md:flex-row items-center justify-center gap-2">
            <span>Most VAs stay in column 1 for years.</span>
            <span className="hidden md:inline text-pyvot-accent-start">
              <ArrowRight size={24} />
            </span>
            <span className="text-pyvot-primary font-bold">
              Pyvot training moves you to column 3 in just 25 days.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default OpportunitySection;