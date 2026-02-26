import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, Home, Heart, Briefcase, Shield, Sun } from 'lucide-react';

const FinancialBreakdownCards = () => {
  const expenses = [
    { label: "Rent", cost: "₱8,000" },
    { label: "Food", cost: "₱6,000" },
    { label: "Utilities", cost: "₱3,000" },
    { label: "Transport", cost: "₱2,000" },
    { label: "Internet", cost: "₱2,000" },
    { label: "Phone", cost: "₱500" },
    { label: "Healthcare", cost: "₱1,000" },
  ];

  const totalExpenses = 22500;

  const scenarios = [
    { income: 70000, label: "₱70,000 / month", savings: 70000 - totalExpenses },
    { income: 100000, label: "₱100,000 / month", savings: 100000 - totalExpenses },
  ];

  const impacts = [
    { icon: Home, label: "Condo Down Payment", text: "Within 18 months" },
    { icon: Heart, label: "Family Support", text: "Send ₱15k+ home monthly" },
    { icon: Briefcase, label: "Business Capital", text: "Start your own side hustle" },
    { icon: Shield, label: "Emergency Fund", text: "6 months expenses saved in 1 year" },
    { icon: Sun, label: "Retirement", text: "Start investing early" },
  ];

  return (
    <div className="space-y-12">
      {/* Expenses Breakdown */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <Wallet className="mr-2 text-pyvot-primary" size={20} />
          Typical Monthly Expenses (Single Professional)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {expenses.map((exp, idx) => (
            <div key={idx} className="bg-gray-50 p-3 rounded-lg text-center">
              <div className="text-xs text-gray-500 uppercase tracking-wide">{exp.label}</div>
              <div className="font-bold text-gray-800">{exp.cost}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
          <div className="text-right">
            <span className="text-sm text-gray-500 mr-2">Total Estimated Expenses:</span>
            <span className="font-bold text-red-500">₱{totalExpenses.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Savings Scenarios */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scenarios.map((scenario, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-pyvot-dark to-purple-900 text-white p-8 rounded-xl shadow-xl relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp size={100} />
            </div>
            <div className="relative z-10">
              <div className="text-sm uppercase tracking-widest text-white/70 mb-1">Scenario {idx + 1}</div>
              <div className="text-3xl font-bold mb-4">{scenario.label}</div>
              <div className="space-y-2 mb-6 text-white/80">
                <div className="flex justify-between">
                  <span>Gross Income:</span>
                  <span>₱{scenario.income.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-red-300">
                  <span>Expenses:</span>
                  <span>- ₱{totalExpenses.toLocaleString()}</span>
                </div>
              </div>
              <div className="pt-6 border-t border-white/20">
                <div className="flex justify-between items-end">
                  <span className="font-medium text-lg">Potential Savings:</span>
                  <span className="text-3xl font-bold text-pyvot-accent-start">₱{scenario.savings.toLocaleString()}</span>
                </div>
                <div className="text-xs text-right text-white/60 mt-1">per month</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Real World Impact */}
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">What This Actually Means For Your Life</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {impacts.map((item, idx) => (
            <motion.div 
              key={idx}
              className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all text-center"
            >
              <div className="w-10 h-10 mx-auto bg-purple-50 text-pyvot-primary rounded-full flex items-center justify-center mb-3">
                <item.icon size={20} />
              </div>
              <div className="font-bold text-gray-900 text-sm mb-1">{item.label}</div>
              <div className="text-xs text-gray-500">{item.text}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinancialBreakdownCards;