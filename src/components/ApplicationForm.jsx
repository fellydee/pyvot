import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';

const ApplicationForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Received",
        description: "Application submitted successfully! We'll review and contact you soon.",
        duration: 5000,
      });
      e.target.reset();
    }, 1500);
  };

  return (
    <section id="application-form" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="bg-pyvot-primary p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Apply for the Next Cohort</h2>
            <div className="text-white/80 text-sm space-y-1">
              <p>Cohort size: <span className="font-semibold text-white">15-20 operators</span></p>
              <p>Next cohort starts: <span className="font-semibold text-white">April 2026</span></p>
              <p>Deadline: <span className="font-semibold text-white">March 15, 2026</span></p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input 
                  required 
                  type="text" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button focus:border-transparent outline-none transition-all"
                  placeholder="Juan dela Cruz"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  required 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button focus:border-transparent outline-none transition-all"
                  placeholder="juan@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <input 
                required 
                type="tel" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button focus:border-transparent outline-none transition-all"
                placeholder="+63 900 000 0000"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Current Work Situation</label>
              <div className="relative">
                <select 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button focus:border-transparent outline-none transition-all appearance-none bg-white"
                >
                  <option>Employed VA (Full-time)</option>
                  <option>Freelance VA (Part-time)</option>
                  <option>Corporate Employee (Looking to switch)</option>
                  <option>Student / Fresh Grad</option>
                  <option>Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Why do you want to join this program?</label>
              <textarea 
                required 
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button focus:border-transparent outline-none transition-all resize-none"
                placeholder="Tell us about your goals..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">What's one thing you've built, solved, or figured out that you're proud of?</label>
              <textarea 
                required 
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pyvot-button focus:border-transparent outline-none transition-all resize-none"
                placeholder="It doesn't have to be work-related..."
              />
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold py-6 text-lg shadow-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
            
            <p className="text-xs text-center text-gray-500">
              By submitting, you agree to our privacy policy. We will never share your data.
            </p>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ApplicationForm;