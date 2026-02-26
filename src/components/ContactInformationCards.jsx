import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, MapPin } from 'lucide-react';

const ContactInformationCards = () => {
  const cards = [
    {
      icon: MessageCircle,
      title: "What's App",
      content: "0981-777-7793",
      link: "https://wa.me/639817777793",
      action: "Chat with us"
    },
    {
      icon: Mail,
      title: "Email",
      content: "connect@pyvotpremier.com",
      link: "mailto:connect@pyvotpremier.com",
      action: "Send an email"
    },
    {
      icon: MapPin,
      title: "Address",
      content: "AVL Building Democracia St. Jaro, Iloilo City",
      link: "https://www.google.com/maps/search/?api=1&query=AVL+Building+Democracia+St+Jaro+Iloilo+City",
      action: "View on map"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
      {cards.map((card, index) => (
        <motion.a
          key={index}
          href={card.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100 group"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pyvot-accent-start to-pyvot-accent-end flex items-center justify-center text-white mb-6 shadow-md group-hover:rotate-12 transition-transform duration-300">
            <card.icon size={32} />
          </div>
          <h3 className="text-xl font-bold text-pyvot-primary mb-2">{card.title}</h3>
          <p className="text-gray-600 mb-6 font-medium">{card.content}</p>
          <span className="text-sm text-pyvot-button font-bold uppercase tracking-wide group-hover:underline decoration-2 underline-offset-4">
            {card.action}
          </span>
        </motion.a>
      ))}
    </div>
  );
};

export default ContactInformationCards;