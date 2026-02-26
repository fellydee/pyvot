import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

function AboutPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 flex items-center justify-center">
      <Helmet>
        <title>About Us | Pyvot</title>
        <meta name="description" content="Learn about Pyvot's mission to help business owners reclaim their time." />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-pyvot-primary mb-6">
            About Us
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            This page is currently under development. We're crafting our story to share with you soon.
          </p>
          <div className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 inline-block">
             <span className="text-6xl">🏢</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AboutPage;