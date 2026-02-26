import React from 'react';
import { Helmet } from 'react-helmet';
import BusinessOwnersHero from '@/components/BusinessOwnersHero';
import WasteSection from '@/components/WasteSection';
import TransformationSection from '@/components/TransformationSection';
import OperatorsSection from '@/components/OperatorsSection';
import AIMultiplierSection from '@/components/AIMultiplierSection';
import ObjectionSection from '@/components/ObjectionSection';
import TimelinesSection from '@/components/TimelinesSection';
import OfferSection from '@/components/OfferSection';
import SocialProofSection from '@/components/SocialProofSection';
import CloseSection from '@/components/CloseSection';
import { Button } from '@/components/ui/button';

const BusinessOwnersPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Pyvot - For Business Owners | AI-Trained Operators</title>
        <meta 
          name="description" 
          content="Transform your business efficiency. Stop doing $27/hour work. Get TESDA-certified, AI-trained operators who think like owners." 
        />
      </Helmet>

      <BusinessOwnersHero />
      <WasteSection />
      <TransformationSection />
      <OperatorsSection />
      <AIMultiplierSection />
      <ObjectionSection />
      <TimelinesSection />
      <OfferSection />
      <SocialProofSection />
      <CloseSection />

      {/* Special Lead Magnet Section for this page */}
      <section className="bg-pyvot-dark py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Download our free guide: "The $300K Problem"</h3>
          <p className="text-white/60 mb-8 max-w-2xl mx-auto">
            See the full breakdown of how admin work is silently killing your margins, and the exact system we use to fix it.
          </p>
          
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg border border-transparent focus:ring-2 focus:ring-pyvot-button outline-none text-gray-900"
            />
            <Button className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold px-6 py-3 h-auto">
              Get The Guide
            </Button>
          </form>

          <div className="mt-12 pt-8 border-t border-white/10 text-white/40 text-sm">
            <p>Pyvot is a TESDA-certified institution. We adhere to the highest standards of vocational training and labor ethics.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessOwnersPage;