import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Lightbulb, TrendingUp, Cpu, Briefcase } from 'lucide-react';

const WhoGetsInSection = () => {
  const criteria = [
    { icon: MessageCircle, text: "English Fluency (C1/C2 Level)" },
    { icon: Lightbulb, text: "Problem-Solving Ability" },
    { icon: TrendingUp, text: "Growth Mindset" },
    { icon: Cpu, text: "Technical Aptitude" },
    { icon: Briefcase, text: "Unquestionable Professionalism" }
  ];

  const steps = [
    "Application", "Skills Assessment", "Video Interview", "Trial Project", "Acceptance"
  ];

  return (
    <section className="py-16 md:py-24 bg-pyvot-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Criteria */}
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Who Gets In?</h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              We are extremely selective. We accept less than 5% of applicants because our clients expect the top 1% of talent. We look for potential, not just experience.
            </p>
            <div className="space-y-4">
              {criteria.map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="p-2 bg-white/10 rounded-lg text-pyvot-accent-start">
                    <item.icon size={20} />
                  </div>
                  <span className="font-medium text-lg">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Process */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pyvot-accent-start/20 to-transparent rounded-2xl blur-2xl"></div>
            <div className="relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">Selection Process</h3>
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pyvot-button flex items-center justify-center font-bold text-sm mr-4">
                      {index + 1}
                    </div>
                    <div className="flex-grow h-px bg-white/10 mr-4"></div>
                    <span className="font-semibold text-gray-200">{step}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm text-gray-400 italic">
                  "I don't have experience yet..." <br />
                  <span className="text-white not-italic font-medium">Apply anyway. If you have the raw intelligence and drive, we can teach you the rest.</span>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhoGetsInSection;