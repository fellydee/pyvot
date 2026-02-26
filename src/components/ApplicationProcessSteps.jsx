import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ClipboardCheck, Video, Layout, CheckCircle } from 'lucide-react';

const ApplicationProcessSteps = () => {
  const steps = [
    {
      icon: FileText,
      title: "Step 1: Application",
      duration: "15 min",
      desc: "Fill out the form below. Tell us your story."
    },
    {
      icon: ClipboardCheck,
      title: "Step 2: Assessment",
      duration: "30 min",
      desc: "Basic logic and English proficiency test."
    },
    {
      icon: Video,
      title: "Step 3: Interview",
      duration: "45 min",
      desc: "Video call with our admissions team."
    },
    {
      icon: Layout,
      title: "Step 4: Trial Project",
      duration: "2-3 hours",
      desc: "Paid trial task to prove your skills."
    },
    {
      icon: CheckCircle,
      title: "Step 5: Acceptance",
      duration: "Welcome!",
      desc: "Get your offer letter and start date."
    }
  ];

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl border border-gray-100"
          >
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-pyvot-primary mb-3">
              <step.icon size={20} />
            </div>
            <h4 className="font-bold text-gray-900 text-sm mb-1">{step.title}</h4>
            <div className="text-xs font-semibold text-pyvot-accent-start mb-2">{step.duration}</div>
            <p className="text-xs text-gray-500">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationProcessSteps;