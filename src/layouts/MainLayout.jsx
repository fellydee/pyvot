import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

function MainLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Add padding-top to account for fixed header */}
      <main className="pt-16 md:pt-20">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}

export default MainLayout;