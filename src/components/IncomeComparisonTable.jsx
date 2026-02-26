import React from 'react';
import { Check, X, Minus } from 'lucide-react';

const IncomeComparisonTable = () => {
  return (
    <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200">
      <table className="w-full text-left border-collapse bg-white">
        <thead>
          <tr className="bg-pyvot-primary text-white">
            <th className="p-4 md:p-6 text-sm md:text-base font-bold w-1/4">Comparison</th>
            <th className="p-4 md:p-6 text-sm md:text-base font-semibold w-1/4 bg-white/10">Entry-Level VA</th>
            <th className="p-4 md:p-6 text-sm md:text-base font-semibold w-1/4 bg-white/5">Experienced Generalist</th>
            <th className="p-4 md:p-6 text-sm md:text-base font-bold w-1/4 bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end text-white">
              Premium AI Operator
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr className="hover:bg-gray-50/50 transition-colors">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Hourly Rate</td>
            <td className="p-4 md:p-6 text-gray-600">$3 - $5 / hour</td>
            <td className="p-4 md:p-6 text-gray-600">$6 - $10 / hour</td>
            <td className="p-4 md:p-6 font-bold text-pyvot-primary bg-purple-50/30">$15 - $30 / hour</td>
          </tr>
          <tr className="hover:bg-gray-50/50 transition-colors bg-gray-50/30">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Monthly Income</td>
            <td className="p-4 md:p-6 text-gray-600">₱25k - ₱40k</td>
            <td className="p-4 md:p-6 text-gray-600">₱50k - ₱80k</td>
            <td className="p-4 md:p-6 font-bold text-pyvot-primary bg-purple-50/30">₱120k - ₱250k+</td>
          </tr>
          <tr className="hover:bg-gray-50/50 transition-colors">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Primary Skill</td>
            <td className="p-4 md:p-6 text-gray-600">Task Execution</td>
            <td className="p-4 md:p-6 text-gray-600">Project Management</td>
            <td className="p-4 md:p-6 font-bold text-pyvot-primary bg-purple-50/30">AI-Driven Strategy</td>
          </tr>
          <tr className="hover:bg-gray-50/50 transition-colors bg-gray-50/30">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Job Security</td>
            <td className="p-4 md:p-6 text-gray-600 text-red-500 font-medium">Low (Easily Replaced)</td>
            <td className="p-4 md:p-6 text-gray-600 text-yellow-600 font-medium">Medium</td>
            <td className="p-4 md:p-6 font-bold text-green-600 bg-purple-50/30">High (Strategic Partner)</td>
          </tr>
          <tr className="hover:bg-gray-50/50 transition-colors">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Career Path</td>
            <td className="p-4 md:p-6 text-gray-600">Stagnant</td>
            <td className="p-4 md:p-6 text-gray-600">Slow Growth</td>
            <td className="p-4 md:p-6 font-bold text-pyvot-primary bg-purple-50/30">Chief of Staff / COO</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default IncomeComparisonTable;