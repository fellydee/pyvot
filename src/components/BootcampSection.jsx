import React from 'react';
import { motion } from 'framer-motion';
import BootcampWeekAccordion from './BootcampWeekAccordion';
import { Palette, Settings, BarChart } from 'lucide-react';

const BootcampSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column: Intro & Tracks */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-6 leading-tight">
                The Pyvot Intensive: <br />
                <span className="text-2xl md:text-3xl text-gray-600 font-medium">25-Day AI-Fluent Operator Bootcamp</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                This isn't a video course you watch at 2x speed. It's a grueling, hands-on apprenticeship designed to break bad habits and build elite capabilities.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">Plus: Specialized Tracks</h3>
              <div className="space-y-4">
                {[
                  { icon: Palette, title: "Marketing & Creative", desc: "Content strategy, design generation, social automation." },
                  { icon: Settings, title: "Operations & Admin", desc: "Project management, SOP building, systems architecture." },
                  { icon: BarChart, title: "Finance & Data", desc: "Reporting, spreadsheet automation, data analysis." }
                ].map((track, i) => (
                  <div key={i} className="flex items-start p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <div className="p-2 bg-white rounded-md shadow-sm mr-4 text-pyvot-accent-start">
                      <track.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{track.title}</h4>
                      <p className="text-sm text-gray-600">{track.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Curriculum Accordion */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
               <BootcampWeekAccordion />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BootcampSection;