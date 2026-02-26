import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Twitter, Linkedin, Share2, Mail } from 'lucide-react';

function Footer() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    
    // Initial implementation using localStorage
    const subscribers = JSON.parse(localStorage.getItem('pyvot_newsletter_subscribers') || '[]');
    subscribers.push({ email, date: new Date().toISOString() });
    localStorage.setItem('pyvot_newsletter_subscribers', JSON.stringify(subscribers));

    toast({
      title: "Subscribed!",
      description: "Thank you for subscribing to our newsletter.",
    });
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Company Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <div className="text-3xl font-bold bg-gradient-to-r from-pyvot-accent-start to-pyvot-accent-end bg-clip-text text-transparent">
                Pyvot
              </div>
            </Link>
            <p className="text-gray-600 leading-relaxed">
              Pyvot is a pioneering outsourcing and training institution in the Philippines, certified by the Technical Education and Skills Development Authority (TESDA).
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-pyvot-primary transition-colors p-2 hover:bg-purple-50 rounded-full">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pyvot-primary transition-colors p-2 hover:bg-purple-50 rounded-full">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pyvot-primary transition-colors p-2 hover:bg-purple-50 rounded-full">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          {/* Middle Column: Useful Links */}
          <div>
            <h3 className="text-lg font-bold text-pyvot-primary mb-6">Useful Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Services', path: '/services' },
                { name: 'Training Programs', path: '/training-programs' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-600 hover:text-pyvot-accent-start transition-colors font-medium flex items-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-pyvot-accent-start mr-2 opacity-0 hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Subscribe Now */}
          <div>
            <h3 className="text-lg font-bold text-pyvot-primary mb-6">Subscribe Now</h3>
            <p className="text-gray-600 mb-4">
              Stay updated with our latest news and offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your mail here"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pyvot-button focus:border-transparent transition-all"
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-pyvot-button hover:bg-pyvot-button-hover text-white font-bold py-3"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-500 text-sm font-medium">
            ©2025 All Rights Reserved. PYVOT PHILIPPINES
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;