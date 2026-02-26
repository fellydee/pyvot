import React from 'react';
import { motion } from 'framer-motion';
import { Mic, PenTool, Linkedin, Video, Mail, FileText } from 'lucide-react';

const AIMultiplierSection = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-6"
          >
            Your Competitor Isn't Working Harder.
          </motion.h2>
          <p className="text-xl text-gray-600">
            They're leveraging AI-trained staff. Here is the math of the modern operator:
          </p>
        </div>

        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 shadow-inner">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Input Side */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 text-center md:text-left"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-md mb-6">
                <Mic size={32} className="text-pyvot-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">The Input</h3>
              <p className="text-gray-500 font-medium">1 Hour Podcast Recording</p>
            </motion.div>

            {/* Multiplier Visual */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <div className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-2">Pyvot AI Workflow</div>
              <div className="w-full md:w-64 h-2 bg-gray-200 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end"
                />
              </div>
              <div className="mt-2 text-3xl font-bold text-pyvot-accent-end">10x Output</div>
            </div>

            {/* Output Side */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 grid grid-cols-2 gap-4"
            >
              {[
                { icon: Linkedin, text: "5 LinkedIn Posts" },
                { icon: Mail, text: "1 Newsletter" },
                { icon: Video, text: "3 Video Shorts" },
                { icon: FileText, text: "2 Blog Articles" },
                { icon: Mail, text: "Email Sequence" },
                { icon: PenTool, text: "Twitter Threads" },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg shadow-sm flex items-center space-x-3">
                  <item.icon size={16} className="text-pyvot-primary" />
                  <span className="text-sm font-semibold text-gray-700">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Traditional VAs transcribe. <span className="font-bold text-pyvot-primary">Pyvot Operators multiply.</span> How much faster could you scale if one hour of your time created a week's worth of content?
          </p>
        </div>
      </div>
    </section>
  );
};

export default AIMultiplierSection;