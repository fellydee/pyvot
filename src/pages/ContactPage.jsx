import React from 'react';
import { Helmet } from 'react-helmet';
import ContactHero from '@/components/ContactHero';
import ContactInformationCards from '@/components/ContactInformationCards';
import ContactForm from '@/components/ContactForm';

function ContactPage() {
  return (
    <div className="min-h-screen bg-white pb-12">
      <Helmet>
        <title>Contact Us - Pyvot | We're Here to Help</title>
        <meta 
          name="description" 
          content="Get in touch with Pyvot. Whether you're looking for services or training, we're ready to assist you. Contact us via WhatsApp, Email, or visit our Iloilo office." 
        />
      </Helmet>

      <ContactHero />
      <ContactInformationCards />
      <ContactForm />
    </div>
  );
}

export default ContactPage;