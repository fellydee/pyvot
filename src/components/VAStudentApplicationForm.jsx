import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';

const VAStudentApplicationForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Submitted Successfully!",
        description: "We've received your application. Check your email for next steps.",
        variant: "default", // or "success" if you have custom variants
        duration: 5000,
      });
      e.target.reset();
    }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
      <div className="bg-pyvot-primary px-6 py-4 border-b border-white/10">
        <h3 className="text-xl font-bold text-white">Start Your Application</h3>
        <p className="text-white/70 text-sm">Join the next cohort of elite operators.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none" placeholder="Maria Santos" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email Address <span className="text-red-500">*</span></label>
            <input required type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none" placeholder="maria@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Phone Number <span className="text-red-500">*</span></label>
            <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none" placeholder="+63 900 000 0000" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Current Location <span className="text-red-500">*</span></label>
            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none" placeholder="City, Province" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Current Monthly Income <span className="text-red-500">*</span></label>
            <select required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none bg-white">
              <option value="">Select Range</option>
              <option value="0-10k">₱0 - ₱10,000</option>
              <option value="10k-20k">₱10,000 - ₱20,000</option>
              <option value="20k-35k">₱20,000 - ₱35,000</option>
              <option value="35k-50k">₱35,000 - ₱50,000</option>
              <option value="50k+">₱50,000+</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Years of Experience <span className="text-red-500">*</span></label>
            <input required type="number" min="0" step="0.5" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none" placeholder="e.g. 2.5" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Current Skills (Check all that apply) <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {['Social Media Mgmt', 'Data Entry', 'Graphic Design (Canva)', 'Customer Support', 'Email Management', 'Project Mgmt', 'Video Editing', 'Copywriting', 'Bookkeeping'].map((skill) => (
              <label key={skill} className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="rounded text-pyvot-button focus:ring-pyvot-button" />
                <span>{skill}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Why are you applying? <span className="text-red-500">*</span></label>
          <textarea required rows={4} maxLength={1000} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none resize-none" placeholder="Tell us about your goals and why you want to become an AI Operator... (Max 250 words)"></textarea>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">What concerns do you have? (Optional)</label>
          <textarea rows={3} maxLength={600} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button outline-none resize-none" placeholder="Any questions or hesitations? (Max 150 words)"></textarea>
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold py-6 text-lg shadow-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting Application...
            </>
          ) : (
            "Submit Application"
          )}
        </Button>
        <p className="text-xs text-center text-gray-500 mt-4">
          By clicking submit, you agree to allow Pyvot to process your data for recruitment purposes.
        </p>
      </form>
    </div>
  );
};

export default VAStudentApplicationForm;