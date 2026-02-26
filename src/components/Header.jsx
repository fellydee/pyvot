import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Twitter, Linkedin, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    const element = document.getElementById('booking') || document.getElementById('intake-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'For Business Owners', path: '/business-owners' },
    { name: 'For VA Students', path: '/va-students' },
    { name: 'Services', path: '/services' },
    { name: 'Training Programs', path: '/training-programs' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-pyvot-dark shadow-md' : 'bg-pyvot-dark/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 shrink-0">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent">
              Pyvot
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm xl:text-base transition-colors font-medium relative ${
                  isActive(link.path) 
                    ? 'text-white font-bold' 
                    : 'text-white/80 hover:text-white'
                } ${link.path === '/business-owners' ? 'text-pyvot-accent-end hover:text-pyvot-accent-start' : ''} ${link.path === '/va-students' ? 'text-white hover:text-pyvot-accent-start' : ''}`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="desktop-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-pyvot-accent-start"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Section: Socials + CTA */}
          <div className="hidden lg:flex items-center space-x-4 ml-4">
             {/* Social Icons */}
             <div className="flex items-center space-x-2 border-r border-white/20 pr-4">
              <a href="#" className="text-white/70 hover:text-pyvot-accent-start transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white/70 hover:text-pyvot-accent-start transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-white/70 hover:text-pyvot-accent-start transition-colors">
                <Share2 size={18} />
              </a>
             </div>

            {/* CTA */}
            <div className="shrink-0">
              <Button
                onClick={scrollToBooking}
                size="lg"
                className="bg-pyvot-button hover:bg-pyvot-button-hover text-white font-semibold shadow-lg transition-colors duration-300"
              >
                Book a Call
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-pyvot-dark border-t border-white/10 overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block w-full text-left py-2 px-3 rounded-lg transition-colors font-medium ${
                    isActive(link.path)
                      ? 'bg-white/10 text-white font-bold'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  } ${link.path === '/business-owners' ? 'text-pyvot-accent-end' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile Socials */}
              <div className="flex items-center justify-center space-x-6 py-4 border-t border-white/10 mt-2">
                 <a href="#" className="text-white/70 hover:text-pyvot-accent-start transition-colors">
                  <Twitter size={24} />
                </a>
                <a href="#" className="text-white/70 hover:text-pyvot-accent-start transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="text-white/70 hover:text-pyvot-accent-start transition-colors">
                  <Share2 size={24} />
                </a>
              </div>

              <div className="pt-2">
                <Button
                  onClick={scrollToBooking}
                  className="w-full bg-pyvot-button hover:bg-pyvot-button-hover text-white font-semibold"
                >
                  Book a Call
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;