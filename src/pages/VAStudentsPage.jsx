import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CareerProgressionComparison from '@/components/CareerProgressionComparison';
import BenefitsOfLevelingUp from '@/components/BenefitsOfLevelingUp';
import BootcampWeekAccordion from '@/components/BootcampWeekAccordion';
import PlacementPipelineVA from '@/components/PlacementPipelineVA';
import ApplicationProcessSteps from '@/components/ApplicationProcessSteps';
import VAStudentApplicationForm from '@/components/VAStudentApplicationForm';
import TwoPathsComparison from '@/components/TwoPathsComparison';

const VAStudentsPage = () => {
  const scrollToApplication = () => {
    const element = document.getElementById('application-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const skills = [
    "Project Management", "Customer Support", "Email Marketing", "Social Media", 
    "Data Entry", "Calendar Mgmt", "Basic Research", "Lead Gen", 
    "Content Writing", "CRM Updates", "Reporting", "Transcription"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Pyvot - For VA Students | Become an AI Operator</title>
        <meta 
          name="description" 
          content="Stop being a Virtual Assistant. Train to become a TESDA-certified, AI-enabled Operator. Build a real career, not just a gig." 
        />
      </Helmet>

      {/* 1. Hero / The Lie You've Been Sold */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-pyvot-dark overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pyvot-dark z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-sm font-bold mb-6 tracking-wide uppercase">
              The VA Industry is Lying to You
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Stop Being a <span className="text-gray-400 line-through decoration-red-500 decoration-4">Virtual Assistant.</span><br />
              Start Being an <span className="text-transparent bg-clip-text bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end">Operator.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed">
              The era of the "General VA" is dead. AI is replacing task-doers. <br className="hidden md:block"/>
              The only way to survive—and thrive—is to become the one controlling the AI.
            </p>
            <Button 
              onClick={scrollToApplication}
              className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Apply for the Next Cohort
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. What You're Actually Worth (Reality Section) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why The System Keeps You Cheap
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Agencies want you to stay unskilled so they can pay you peanuts and charge clients a premium. They treat you like a cog in a machine.
                </p>
                <p>
                  Freelancing platforms (Upwork, OLJ) drive prices down by pitting you against thousands of desperate people willing to work for pennies.
                </p>
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                  <p className="text-red-800 font-bold">
                    The Result: You work harder every year just to stay in the same place.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000" 
                alt="Overworked professional" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <p className="text-white font-bold text-xl">Stop competing on price. Compete on value.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Opportunity Section (Career Progression) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-6">
              What You're Actually Worth
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              You already have the raw skills. You're doing professional knowledge work. The question isn't whether you're worth more — it's whether you know how to position yourself to get paid for it.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-4xl mx-auto">
              {skills.map((skill, idx) => (
                <span key={idx} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>

            <p className="text-lg text-pyvot-primary font-bold">
              These skills are worth significantly more when you know how to leverage them.
            </p>
          </div>
          
          <CareerProgressionComparison />
        </div>
      </section>

      {/* 4. Bootcamp Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-4">
              The Training: 5 Weeks to Transformation
            </h2>
            <p className="text-lg text-gray-600">
              This is not a "watch videos" course. This is an intense, hands-on bootcamp designed to break your bad habits and rebuild you as an Operator.
            </p>
          </div>
          <BootcampWeekAccordion />
        </div>
      </section>

      {/* 5. Placement Pipeline */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-4">
              We Don't Just Train You. We Place You.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We are a talent agency first. Our business model depends on you getting hired by high-paying clients.
            </p>
          </div>
          <PlacementPipelineVA />
        </div>
      </section>

      {/* 6. Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BenefitsOfLevelingUp />
        </div>
      </section>

      {/* 7. Who Gets In / Application Process */}
      <section className="py-20 bg-pyvot-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 text-yellow-400 mb-4 font-bold uppercase tracking-wider text-sm">
                <Lock size={16} />
                <span>Exclusive Cohort</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Who Gets In?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                We are extremely selective. We only accept 15-20 students per cohort because we guarantee quality to our clients.
              </p>
              
              <div className="space-y-6">
                <div className="bg-white/10 p-6 rounded-lg border border-white/10">
                  <h4 className="font-bold text-xl mb-2">We look for:</h4>
                  <ul className="space-y-2 text-white/70">
                    <li className="flex items-center"><CheckCircle size={16} className="text-green-400 mr-2" /> English proficiency (C1/C2 level)</li>
                    <li className="flex items-center"><CheckCircle size={16} className="text-green-400 mr-2" /> Critical thinking ability</li>
                    <li className="flex items-center"><CheckCircle size={16} className="text-green-400 mr-2" /> Hunger for growth (Coachability)</li>
                  </ul>
                </div>
                
                <div className="bg-red-900/20 p-6 rounded-lg border border-red-500/30">
                  <h4 className="font-bold text-xl mb-2 text-red-200">We do NOT accept:</h4>
                  <ul className="space-y-2 text-white/70">
                    <li className="flex items-center"><XCircle size={16} className="text-red-400 mr-2" /> People looking for "easy money"</li>
                    <li className="flex items-center"><XCircle size={16} className="text-red-400 mr-2" /> Those unwilling to learn new tech</li>
                    <li className="flex items-center"><XCircle size={16} className="text-red-400 mr-2" /> Zero experience (min 6 months work exp required)</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-white text-pyvot-dark p-8 rounded-xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-center">The Application Process</h3>
              <ApplicationProcessSteps />
              <div className="mt-8 text-center p-4 bg-gray-100 rounded-lg text-sm text-gray-600">
                <span className="font-bold block mb-1">Next Cohort Starts:</span>
                April 15, 2026 (Only 4 spots remaining)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Paths From Here */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <TwoPathsComparison />
        </div>
      </section>

      {/* 9. Apply Now (Form Section) */}
      <section id="application-form" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-pyvot-primary mb-4">
              Secure Your Future
            </h2>
            <p className="text-xl text-gray-600">
              Apply now for the next cohort. It takes less than 10 minutes.
            </p>
          </div>
          <VAStudentApplicationForm />
        </div>
      </section>
    </div>
  );
};

export default VAStudentsPage;