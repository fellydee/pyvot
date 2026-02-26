import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const SocialProofSection = () => {
  const stats = [
    { value: "500+", label: "Placements" },
    { value: "18+", label: "Months Avg Tenure" },
    { value: "95%", label: "Match Success Rate" },
    { value: "TESDA", label: "Certified Institution" },
    { value: "300+", label: "Operators Trained" },
    { value: "4+", label: "Years Experience" },
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      title: "CEO, TechFlow Solutions",
      text: "I was skeptical about hiring overseas. Pyvot completely changed my mind. My operator, Maria, runs my entire email marketing division now. I couldn't operate without her.",
      rating: 5
    },
    {
      name: "Michael Chen",
      title: "Founder, Growth Masters",
      text: "The difference is the training. These aren't just assistants; they are actual business operators. It saved me at least 25 hours a week immediately.",
      rating: 5
    },
    {
      name: "David Miller",
      title: "Director, Miller Realty Group",
      text: "Pyvot's matching process is scary accurate. The first candidate they presented was perfect. 6 months later, she's still crushing it.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pyvot-primary mb-6">
            The Record Speaks
          </h2>
          <p className="text-xl text-gray-600">Results, not promises.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-3xl md:text-4xl font-bold text-pyvot-accent-end mb-2">{stat.value}</div>
              <div className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-pyvot-button flex flex-col h-full"
            >
              <div className="flex mb-4 text-yellow-400">
                {[...Array(t.rating)].map((_, r) => (
                  <Star key={r} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 flex-grow">"{t.text}"</p>
              <div>
                <div className="font-bold text-gray-900">{t.name}</div>
                <div className="text-sm text-gray-500">{t.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;