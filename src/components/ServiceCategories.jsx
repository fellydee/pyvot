import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Megaphone, Users, Laptop } from 'lucide-react';

function ServiceCategories() {
  const categories = [
    {
      icon: Settings,
      title: 'Operations & Admin',
      problem: 'You\'re stuck in email hell, scheduling chaos, and data entry.',
      solution: [
        'Inbox zero management',
        'Complex calendar Tetris',
        'CRM hygiene & updates',
        'Travel & logistics coordination',
        'SOP creation & documentation'
      ],
      outcome: 'You focus on strategy. Operations run on autopilot.'
    },
    {
      icon: Megaphone,
      title: 'Marketing & Content',
      problem: 'You post sporadically. Your brand presence is inconsistent.',
      solution: [
        'Social media scheduling',
        'Content repurposing',
        'Basic graphic design (Canva)',
        'Newsletter formatting & sending',
        'Community engagement'
      ],
      outcome: 'Consistent visibility without the daily grind.'
    },
    {
      icon: Users,
      title: 'Sales Support & Lead Gen',
      problem: 'Leads are slipping through the cracks. Follow-up is weak.',
      solution: [
        'LinkedIn prospecting',
        'Lead qualification & scoring',
        'Initial outreach & follow-up',
        'Appointment setting',
        'Pipeline management'
      ],
      outcome: 'A full calendar of qualified sales calls.'
    },
    {
      icon: Laptop,
      title: 'Technical & Project Support',
      problem: 'Projects are stalling. Tech headaches are slowing you down.',
      solution: [
        'Project management (Asana/ClickUp)',
        'Basic website updates',
        'Research & data gathering',
        'Vendor coordination',
        'Reporting & analytics'
      ],
      outcome: 'Projects move forward. Tech works for you, not against you.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 flex flex-col h-full"
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end text-white mr-4 shadow-md">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-pyvot-primary">{category.title}</h3>
                </div>

                <div className="mb-6 flex-grow">
                  <p className="text-pyvot-charcoal font-bold mb-4 text-lg border-l-4 border-pyvot-accent-start pl-3">
                    Problem: {category.problem}
                  </p>
                  
                  <ul className="space-y-2 mb-6 ml-4">
                    {category.solution.map((item, idx) => (
                      <li key={idx} className="flex items-start text-gray-600">
                        <span className="text-pyvot-button mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100">
                  <p className="text-pyvot-primary font-bold text-lg">
                    Outcome: <span className="text-gray-700 font-medium">{category.outcome}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServiceCategories;