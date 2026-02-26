import React from 'react';
import { motion } from 'framer-motion';

const MoneyTransparencySection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-6"
          >
            How the Money Works (The Transparent Version)
          </motion.h2>
          <p className="text-lg text-gray-600">
            We believe in radical transparency. Here is exactly how our business model works.
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100 shadow-sm mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="pb-8 md:pb-0">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">We Charge Clients</p>
              <p className="text-4xl font-bold text-gray-900">$20 - $35</p>
              <p className="text-sm text-gray-500 mt-1">per hour</p>
            </div>
            <div className="py-8 md:py-0">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">You Earn</p>
              <p className="text-4xl font-bold text-pyvot-primary">$12 - $20</p>
              <p className="text-sm text-gray-500 mt-1">per hour (varies by role)</p>
            </div>
            <div className="pt-8 md:pt-0">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Pyvot Margin</p>
              <p className="text-4xl font-bold text-gray-400">~40%</p>
              <p className="text-sm text-gray-500 mt-1">reinvested in support</p>
            </div>
          </div>
        </div>

        <div className="prose prose-lg text-gray-600 mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">"Why does Pyvot take a cut?"</h3>
          <p className="mb-6">
            Great question. When you work solo on Upwork, you keep 90% but you spend 50% of your time hunting for clients, chasing invoices, and worrying about stability.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <div className="bg-white p-6 rounded-lg border border-red-100 shadow-sm">
              <h4 className="font-bold text-red-600 mb-2">Solo VA Reality</h4>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li>Rate: $5/hr</li>
                <li>Unpaid Marketing Hours: 10 hrs/week</li>
                <li>No Training Support</li>
                <li>Client fires you? Income hits $0 immediately.</li>
                <li className="font-bold mt-2">Take Home: ~₱30,000/mo (unstable)</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg border border-green-100 shadow-sm ring-1 ring-green-100">
              <h4 className="font-bold text-green-600 mb-2">Pyvot Operator Reality</h4>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li>Rate: $15/hr</li>
                <li>Marketing: Done for you (0 hours)</li>
                <li>Access to paid AI tools & mentorship</li>
                <li>Client leaves? We redeploy you.</li>
                <li className="font-bold mt-2">Take Home: ~₱100,000/mo (stable)</li>
              </ul>
            </div>
          </div>
          <p>
            Our margin covers the sales team that finds you clients, the legal team that protects you, the mentors who train you, and the software licenses we provide.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MoneyTransparencySection;