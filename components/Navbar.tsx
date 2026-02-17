import React, { useState } from 'react';
import { Menu, X, CheckCircle } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <CheckCircle className="h-8 w-8 text-cico-green" strokeWidth={2.5} />
            <span className="font-bold text-xl tracking-tight text-gray-900">CICO Timeclock</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-cico-green font-medium transition-colors">Home</a>
            <a href="#features" className="text-gray-600 hover:text-cico-green font-medium transition-colors">Features</a>
            <a href="#pricing" className="text-gray-600 hover:text-cico-green font-medium transition-colors">Pricing</a>
            <a href="#about" className="text-gray-600 hover:text-cico-green font-medium transition-colors">About</a>
            <a href="#contact" className="text-gray-600 hover:text-cico-green font-medium transition-colors">Contact</a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-5 py-2.5 text-cico-green font-semibold rounded-lg hover:bg-green-50 transition-colors">
              Login
            </button>
            <button className="px-5 py-2.5 bg-cico-green text-white font-semibold rounded-lg hover:bg-cico-darkGreen shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
              Sign Up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a href="#" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-cico-green hover:bg-green-50">Home</a>
            <a href="#features" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-cico-green hover:bg-green-50">Features</a>
            <a href="#pricing" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-cico-green hover:bg-green-50">Pricing</a>
            <a href="#about" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-cico-green hover:bg-green-50">About</a>
            <a href="#contact" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-cico-green hover:bg-green-50">Contact</a>
            <div className="pt-4 flex flex-col space-y-3">
              <button className="w-full text-center px-5 py-3 text-cico-green font-semibold border border-cico-green rounded-lg hover:bg-green-50">
                Login
              </button>
              <button className="w-full text-center px-5 py-3 bg-cico-green text-white font-semibold rounded-lg hover:bg-cico-darkGreen shadow-md">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;