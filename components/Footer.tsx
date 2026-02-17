import React from 'react';
import { CheckCircle, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="h-6 w-6 text-cico-green" strokeWidth={2.5} />
              <span className="font-bold text-xl text-gray-900">CICO Timeclock</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering businesses with precision time tracking and seamless workforce management tools.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-cico-green transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-cico-green transition-colors">Features</a></li>
              <li><a href="#accessibility" className="hover:text-cico-green transition-colors">Accessibility</a></li>
              <li><a href="#blog" className="hover:text-cico-green transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#about" className="hover:text-cico-green transition-colors">About Us</a></li>
              <li><a href="#pricing" className="hover:text-cico-green transition-colors">Pricing</a></li>
              <li><a href="#contact" className="hover:text-cico-green transition-colors">Contact</a></li>
              <li><a href="#careers" className="hover:text-cico-green transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cico-green transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cico-green transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cico-green transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cico-green transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; 2025 CICO Timeclock. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;