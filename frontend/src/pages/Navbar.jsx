import React, { useState } from 'react';
import { ChevronDown, Menu, X, FileText, Building, CreditCard, Users, Home, Phone, Info } from 'lucide-react';
import Logo from '../assets/alaminos-logos.png'; // ✅ import your logo
import BgImage from '../assets/alaminos-bg.jpeg'; // ✅ import background

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    { name: 'Business Permits & Licenses', icon: FileText, href: '/services/business-permits' },
    { name: 'Civil Registration', icon: Users, href: '/services/civil-registration' },
    { name: 'Tax Assessment & Payment', icon: CreditCard, href: '/services/tax-payment' },
    { name: 'Building Permits', icon: Building, href: '/services/building-permits' }
  ];

  return (
    <nav
      className="relative backdrop-blur-md shadow-lg border-green-800 sticky top-0 z-50"
      style={{
        backgroundImage: `url(${BgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* Overlay for green theme */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-600/90 to-green-700/90"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo and Municipality Info */}
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              {/* ✅ New Logo */}
              <img
                src={Logo}
                alt="Municipality of Alaminos Logo"
                className="w-12 h-12 object-contain rounded-full shadow-lg border-2 border-white"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white leading-tight">
                Municipality of Alaminos
              </h1>
              <p className="text-sm text-green-200 font-medium">Province of Laguna</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="/" className="flex items-center text-green-100 hover:text-white font-medium transition-colors duration-200">
              <Home className="h-4 w-4 mr-1" />
              Home
            </a>
            
            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                className="flex items-center text-green-100 hover:text-white font-medium transition-colors duration-200"
              >
                <FileText className="h-4 w-4 mr-1" />
                Services
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {isServicesOpen && (
                <div
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                  className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50"
                >
                  <div className="px-4 py-3 border-b border-gray-100 bg-green-50">
                    <h3 className="text-sm font-semibold text-green-800">Available Services</h3>
                  </div>
                  {services.map((service) => (
                    <a
                      key={service.name}
                      href={service.href}
                      className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-150 hover:translate-x-1"
                    >
                      <service.icon className="h-5 w-5 mr-3 text-green-600" />
                      {service.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="/about" className="flex items-center text-green-100 hover:text-white font-medium transition-colors duration-200">
              <Info className="h-4 w-4 mr-1" />
              About
            </a>
            <a href="/contact" className="flex items-center text-green-100 hover:text-white font-medium transition-colors duration-200">
              <Phone className="h-4 w-4 mr-1" />
              Contact
            </a>
            
            {/* CTA Button */}
            <a
              href="/alaminos"
              className="bg-white text-green-700 px-6 py-2.5 rounded-lg font-semibold hover:bg-green-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Access Services
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-green-100 hover:text-white focus:outline-none focus:text-white p-2 rounded-lg hover:bg-green-800 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-green-500 bg-green-700/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="/"
                className="flex items-center px-3 py-3 text-base font-medium text-green-100 hover:text-white hover:bg-green-600 rounded-lg transition-all duration-200"
              >
                <Home className="h-5 w-5 mr-2" />
                Home
              </a>
              
              {/* Mobile Services Section */}
              <div className="px-3 py-2">
                <p className="text-sm font-semibold text-white mb-2 flex items-center">
                  <FileText className="h-4 w-4 mr-2 text-green-200" />
                  Services
                </p>
                <div className="pl-6 space-y-1">
                  {services.map((service) => (
                    <a
                      key={service.name}
                      href={service.href}
                      className="flex items-center py-2 text-sm text-green-100 hover:text-white transition-colors duration-200"
                    >
                      <service.icon className="h-4 w-4 mr-2 text-green-200" />
                      {service.name}
                    </a>
                  ))}
                </div>
              </div>
              
              <a
                href="/about"
                className="flex items-center px-3 py-3 text-base font-medium text-green-100 hover:text-white hover:bg-green-600 rounded-lg transition-all duration-200"
              >
                <Info className="h-5 w-5 mr-2" />
                About
              </a>
              <a
                href="/contact"
                className="flex items-center px-3 py-3 text-base font-medium text-green-100 hover:text-white hover:bg-green-600 rounded-lg transition-all duration-200"
              >
                <Phone className="h-5 w-5 mr-2" />
                Contact
              </a>
              
              {/* Mobile CTA */}
              <div className="pt-4 border-t border-green-500">
                <a
                  href="/services"
                  className="block w-full text-center bg-white text-green-700 px-4 py-3 rounded-lg font-semibold hover:bg-green-50 transition-all duration-200 shadow-lg"
                >
                  Access Services
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="relative bg-gradient-to-r from-green-600/95 to-green-700/95 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-sm">
            <span className="font-medium">Official Electronic Services Portal</span>
            <div className="hidden sm:flex items-center space-x-4 text-xs">
              <span className="opacity-90">Status:</span>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-300 rounded-full mr-2 animate-pulse"></div>
                <span className="font-medium">Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
