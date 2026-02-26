import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, CheckCircle2, TrendingUp, Users } from 'lucide-react';

const TransformationSection = () => {
  const schedule = [
    {
      day: "Monday",
      time: "9:00 AM",
      icon: Clock,
      story: "You start the week with a briefing. Your operator has already organized your priorities, cleared spam, and drafted responses to key clients.",
      highlight: "Proactive Start"
    },
    {
      day: "Tuesday",
      time: "10:30 AM",
      icon: Users,
      story: "While you're in a strategy meeting, your operator is coordinating with 3 vendors and finalizing the quarterly report presentation.",
      highlight: "Parallel Processing"
    },
    {
      day: "Wednesday",
      time: "2:00 PM",
      icon: TrendingUp,
      story: "You focus on sales. Your operator is running the CRM, ensuring every lead from the morning webinar is tagged, segmented, and emailed.",
      highlight: "Zero Lead Leakage"
    },
    {
      day: "Thursday",
      time: "11:15 AM",
      icon: CheckCircle2,
      story: "A client issue pops up. Before you even see it, your operator has flagged it, gathered the necessary account data, and proposed a solution.",
      highlight: "Problem Solving"
    },
    {
      day: "Friday",
      time: "4:00 PM",
      icon: Calendar,
      story: "You log off early. Your operator has already prepped next week's agenda and sent out the team updates. Your weekend is actually yours.",
      highlight: "Reclaimed Freedom"
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pyvot-primary mb-4">
            Here's What Next Month Looks Like
          </h2>
          <p className="text-xl text-gray-600">The shift from "Busy" to "Productive".</p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
            {schedule.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 flex flex-col h-full group"
              >
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                  <span className="font-bold text-pyvot-primary">{item.day}</span>
                  <span className="text-sm font-medium text-gray-400">{item.time}</span>
                </div>
                
                <div className="mb-4 text-pyvot-accent-start group-hover:scale-110 transition-transform duration-300">
                  <item.icon size={32} />
                </div>

                <h4 className="font-bold text-lg mb-2 text-gray-800">{item.highlight}</h4>
                <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                  {item.story}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 max-w-2xl mx-auto"
        >
          <p className="text-xl font-medium text-gray-800">
            This isn't a fantasy. This is how a business is <span className="italic text-pyvot-primary">supposed</span> to run.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TransformationSection;