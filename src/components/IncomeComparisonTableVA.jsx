import React from 'react';

const IncomeComparisonTableVA = () => {
  return (
    <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200">
      <table className="w-full text-left border-collapse bg-white">
        <thead>
          <tr className="bg-pyvot-primary text-white">
            <th className="p-4 md:p-6 text-sm md:text-base font-bold w-1/4">Level</th>
            <th className="p-4 md:p-6 text-sm md:text-base font-semibold w-1/4 bg-white/10">Monthly Income</th>
            <th className="p-4 md:p-6 text-sm md:text-base font-semibold w-1/4 bg-white/5">Hourly Rate</th>
            <th className="p-4 md:p-6 text-sm md:text-base font-semibold w-1/4">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr className="hover:bg-gray-50/50 transition-colors">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Entry Level</td>
            <td className="p-4 md:p-6 text-gray-600">₱20,000 - ₱35,000</td>
            <td className="p-4 md:p-6 text-gray-600">$2 - $4 / hr</td>
            <td className="p-4 md:p-6 text-gray-600">Standard tasks, data entry, basic admin. High competition.</td>
          </tr>
          <tr className="hover:bg-gray-50/50 transition-colors bg-gray-50/30">
            <td className="p-4 md:p-6 font-semibold text-gray-900">Experienced Generalist</td>
            <td className="p-4 md:p-6 text-gray-600">₱35,000 - ₱70,000</td>
            <td className="p-4 md:p-6 text-gray-600">$5 - $10 / hr</td>
            <td className="p-4 md:p-6 text-gray-600">Project management, specialized tools, reliability.</td>
          </tr>
          <tr className="hover:bg-gray-50/50 transition-colors bg-gradient-to-r from-purple-50 to-white">
            <td className="p-4 md:p-6 font-bold text-pyvot-primary">Premium AI-Enabled</td>
            <td className="p-4 md:p-6 font-bold text-pyvot-primary">₱70,000 - ₱120,000+</td>
            <td className="p-4 md:p-6 font-bold text-pyvot-primary">$15 - $25+ / hr</td>
            <td className="p-4 md:p-6 text-gray-800 font-medium">Strategic partner, AI workflow automation, high-leverage output.</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default IncomeComparisonTableVA;