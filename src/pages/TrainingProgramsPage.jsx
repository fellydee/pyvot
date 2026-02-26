import React from 'react';
import { Helmet } from 'react-helmet';
import TrainingHero from '@/components/TrainingHero';
import RealitySection from '@/components/RealitySection';
import OpportunitySection from '@/components/OpportunitySection';
import BootcampSection from '@/components/BootcampSection';
import PlacementPipelineSection from '@/components/PlacementPipelineSection';
import MoneyTransparencySection from '@/components/MoneyTransparencySection';
import WhoGetsInSection from '@/components/WhoGetsInSection';
import ApplicationForm from '@/components/ApplicationForm';

function TrainingProgramsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Pyvot Training Programs - AI-Fluent Operator Bootcamp</title>
        <meta 
          name="description" 
          content="Transform from a commodity VA to a Premium AI-Fluent Operator. Join Pyvot's 25-day intensive bootcamp and 5x your earning potential." 
        />
      </Helmet>

      <main>
        <TrainingHero />
        <RealitySection />
        <OpportunitySection />
        <BootcampSection />
        <PlacementPipelineSection />
        <MoneyTransparencySection />
        <WhoGetsInSection />
        <ApplicationForm />
      </main>

      {/* Training Specific Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-white font-bold text-lg mb-4">Questions?</h3>
          <p className="mb-8 hover:text-white transition-colors">
            Email us: <a href="mailto:training@pyvot.com" className="underline decoration-pyvot-accent-start decoration-2 underline-offset-4">training@pyvot.com</a>
          </p>
          
          <div className="max-w-3xl mx-auto border-t border-gray-800 pt-8">
            <p className="text-sm leading-relaxed">
              Pyvot is the first and only TESDA-certified private training institution for virtual assistant services in the Philippines. We've trained 300+ operators and placed 500+ professionals with premium US clients, with an average tenure of 18+ months.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default TrainingProgramsPage;