import React from 'react';
import { Helmet } from 'react-helmet';
import ServicesHero from '@/components/ServicesHero';
import ComprehensiveServicesList from '@/components/ComprehensiveServicesList';
import PyvotDifference from '@/components/PyvotDifference';
import NotSureSection from '@/components/NotSureSection';
import IntakeForm from '@/components/IntakeForm';

function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Services - Pyvot | AI-Trained Operators for Your Business</title>
        <meta 
          name="description" 
          content="Explore Pyvot's comprehensive virtual assistant services: Digital Marketing, Tech Support, Admin, Sales, HR, and more. AI-trained and TESDA-certified." 
        />
      </Helmet>

      <ServicesHero />
      <ComprehensiveServicesList />
      <PyvotDifference />
      <NotSureSection />
      <IntakeForm />

      {/* Pricing and Stats Footer Note */}
      <section className="bg-gray-100 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-pyvot-primary">500+</div>
              <div className="text-sm text-gray-600">Successful Placements</div>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-pyvot-primary">18+ Months</div>
              <div className="text-sm text-gray-600">Average Tenure</div>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-pyvot-primary">95%</div>
              <div className="text-sm text-gray-600">Match Rate</div>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-pyvot-primary">$2,400 - $3,200</div>
              <div className="text-sm text-gray-600">Monthly Investment</div>
            </div>
          </div>
          <p className="text-sm text-gray-500 italic max-w-2xl mx-auto">
            *All Pyvot operators are TESDA-certified professionals. Pricing includes full-time dedication, ongoing training, and replacement guarantee.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;