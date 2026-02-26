import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

const BootcampWeekAccordion = () => {
  const [activeWeek, setActiveWeek] = useState(0);

  const weeks = [
    {
      title: "Week 1: Foundation + AI Literacy",
      description: "Master the mindset of a strategic partner. Learn the core principles of AI, how LLMs work, and set up your professional digital environment.",
      topics: ["Executive Assistant Mindset", "Intro to LLMs (GPT-4, Claude)", "Digital Security Hygiene", "Communication Protocols"]
    },
    {
      title: "Week 2: Prompt Engineering & AI Mastery",
      description: "Stop 'chatting' with AI and start programming it with natural language. Learn advanced prompting techniques to get enterprise-grade outputs.",
      topics: ["Chain-of-Thought Prompting", "Few-Shot Prompting", "Persona Adoption", "Content Generation Workflows"]
    },
    {
      title: "Week 3: Automation Fundamentals",
      description: "Multiply your time. Connect apps together to automate repetitive tasks without writing a single line of code.",
      topics: ["Zapier & Make.com Basics", "Automating Email Responses", "Calendar Management Automation", "Data Entry Automation"]
    },
    {
      title: "Week 4: Advanced Automation & Security",
      description: "Build complex workflows that handle entire business processes. Learn to safeguard client data in an AI-driven world.",
      topics: ["Multi-step Logic Paths", "Error Handling in Automations", "Data Privacy & Ethics", "Building Standard Operating Procedures (SOPs)"]
    },
    {
      title: "Week 5: Real-World Application",
      description: "Put it all together. Solve real client problems, build your portfolio, and prepare for high-stakes interviews.",
      topics: ["Capstone Project", "Mock Client Interviews", "Portfolio Construction", "Salary Negotiation"]
    }
  ];

  const specializations = [
    { name: "Marketing & Creative", desc: "Content calendars, basic design, social media growth." },
    { name: "Operations & Admin", desc: "Project management, SOP creation, executive support." },
    { name: "Finance & Data", desc: "Basic bookkeeping, reporting, spreadsheet mastery." },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        {weeks.map((week, index) => (
          <div 
            key={index}
            className={`border rounded-xl overflow-hidden transition-all duration-300 ${
              activeWeek === index 
                ? 'border-pyvot-primary/30 shadow-md bg-white' 
                : 'border-gray-200 bg-white hover:border-pyvot-primary/20'
            }`}
          >
            <button
              onClick={() => setActiveWeek(activeWeek === index ? null : index)}
              className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
            >
              <div className="flex items-center gap-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  activeWeek === index 
                    ? 'bg-pyvot-primary text-white' 
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {index + 1}
                </div>
                <span className={`text-lg font-bold ${activeWeek === index ? 'text-pyvot-primary' : 'text-gray-800'}`}>
                  {week.title}
                </span>
              </div>
              {activeWeek === index ? <ChevronUp className="text-pyvot-primary" /> : <ChevronDown className="text-gray-400" />}
            </button>

            <AnimatePresence>
              {activeWeek === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-5 pb-6 pt-0 ml-12">
                    <p className="text-gray-600 mb-4">{week.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {week.topics.map((topic, i) => (
                        <div key={i} className="flex items-center text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
        <h4 className="font-bold text-gray-900 mb-4 text-center">Plus: Choose Your Specialization Track</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {specializations.map((spec, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg shadow-sm text-center">
              <div className="font-bold text-pyvot-primary mb-1">{spec.name}</div>
              <div className="text-xs text-gray-500">{spec.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BootcampWeekAccordion;