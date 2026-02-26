import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Database, LayoutTemplate, Workflow, Award, Users } from 'lucide-react';

const OperatorsSection = () => {
  const features = [
    { icon: Cpu, title: "AI Fluency", desc: "Trained on GPT-4, Claude, and Midjourney workflows." },
    { icon: Workflow, title: "Automation Systems", desc: "Zapier, Make.com, and workflow automation mastery." },
    { icon: Database, title: "CRM Architecture", desc: "HubSpot, Salesforce, and Pipedrive management." },
    { icon: LayoutTemplate, title: "Content Operations", desc: "Canva, CapCut, and social scheduling suites." },
    { icon: ShieldCheck, title: "Data Security", desc: "Enterprise-grade privacy and security protocols." },
  ];

  return (
    <section className="py-20 md:py-28 bg-pyvot-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            We Don't Hire Virtual Assistants.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end">
              We Train AI-Fluent Operators.
            </span>
          </motion.h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Anyone can hire a VA. We build professionals who understand modern business infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Main Feature Cards */}
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end flex items-center justify-center mb-6">
                <feature.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/60">{feature.desc}</p>
            </motion.div>
          ))}

          {/* Stat Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-pyvot-primary to-purple-900 p-8 rounded-xl border border-white/20 flex flex-col justify-center items-center text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Award size={100} />
            </div>
            <div className="relative z-10">
              <div className="text-4xl font-bold mb-2">1-3%</div>
              <div className="text-sm uppercase tracking-widest text-white/80 mb-6">Acceptance Rate</div>
              
              <div className="w-full h-px bg-white/20 mb-6"></div>
              
              <div className="flex flex-col space-y-2">
                <span className="font-bold text-lg">TESDA Certified</span>
                <span className="text-white/70 text-sm">Official Government Accreditation</span>
              </div>
              
              <div className="mt-6 inline-flex items-center bg-white/10 px-4 py-2 rounded-full text-sm font-medium">
                <Users size={16} className="mr-2" />
                500+ Placements
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OperatorsSection;