import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import DifferentiatorSection from '@/components/DifferentiatorSection';
import SocialProofSection from '@/components/SocialProofSection';
import ProcessSection from '@/components/ProcessSection';
import CloseSection from '@/components/CloseSection';

function HomePage() {
  return (
    <div>
      <Helmet>
        <title>Pyvot - AI-Trained Virtual Assistants for Business Owners</title>
        <meta 
          name="description" 
          content="Stop working 60-hour weeks. Get TESDA-certified, AI-trained virtual assistants who think like Directors and cost 70% less. Book your 15-minute strategy call today." 
        />
      </Helmet>

      <Hero />
      <ProblemSection />
      <DifferentiatorSection />
      <SocialProofSection />
      <ProcessSection />
      <CloseSection />
    </div>
  );
}

export default HomePage;