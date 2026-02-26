import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import TrainingProgramsPage from './pages/TrainingProgramsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BusinessOwnersPage from './pages/BusinessOwnersPage';
import VAStudentsPage from './pages/VAStudentsPage';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="business-owners" element={<BusinessOwnersPage />} />
          <Route path="va-students" element={<VAStudentsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="training-programs" element={<TrainingProgramsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;