import React, { useEffect, useState } from "react";
import { ArrowRight, MapPin, Shield, Clock, Users } from "lucide-react";
import Navbar from "./navbar.jsx";

const services = [
  {
    title: "Business Permit and License (BPLS)",
    desc: "File and pay application for new and renewal of business permits online.",
    color: "from-green-500 to-green-600"
  },
  {
    title: "Tricycle Franchise",
    desc: "Apply and renew tricycle franchise permits online.",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    title: "Real Property Tax (RPT)",
    desc: "Pay real property taxes conveniently online.",
    color: "from-teal-500 to-teal-600"
  },
  {
    title: "Mayor's Permit",
    desc: "Apply for mayor's permits for businesses and events.",
    color: "from-green-600 to-green-700"
  },
  {
    title: "Civil Records",
    desc: "Request birth, marriage, and death certificates online.",
    color: "from-emerald-600 to-emerald-700"
  },
  {
    title: "Local Registry",
    desc: "Get certified copies of registry documents online.",
    color: "from-teal-600 to-teal-700"
  },
];

const AlaminosLanding = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Enhanced Background with Compact Green Buildings */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Compact Green Buildings - Top Left */}
        <div 
          className="absolute left-4 top-20 opacity-30 transition-all duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.2}px) translateX(${-10 + scrollY * 0.05}px)`,
          }}
        >
          <svg width="120" height="180" viewBox="0 0 120 180" className="stroke-green-600 fill-green-100/20 stroke-2">
            {/* Compact Building 1 */}
            <rect x="10" y="100" width="30" height="70" />
            <polygon points="10,100 25,85 40,100" />
            <rect x="15" y="110" width="6" height="8" />
            <rect x="29" y="110" width="6" height="8" />
            <rect x="15" y="125" width="6" height="8" />
            <rect x="29" y="125" width="6" height="8" />
            <rect x="18" y="150" width="14" height="20" />
            
            {/* Compact Building 2 */}
            <rect x="50" y="90" width="35" height="80" />
            <polygon points="50,90 67.5,75 85,90" />
            <rect x="55" y="100" width="7" height="10" />
            <rect x="73" y="100" width="7" height="10" />
            <rect x="55" y="120" width="7" height="10" />
            <rect x="73" y="120" width="7" height="10" />
            <rect x="60" y="145" width="15" height="20" />
            
            {/* Small House */}
            <rect x="90" y="120" width="25" height="50" />
            <polygon points="90,120 102.5,110 115,120" />
            <rect x="95" y="130" width="5" height="6" />
            <rect x="105" y="130" width="5" height="6" />
            <rect x="98" y="150" width="12" height="15" />
          </svg>
        </div>

        {/* Compact Green Buildings - Top Right */}
        <div 
          className="absolute right-4 top-32 opacity-25 transition-all duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.15}px) translateX(${10 - scrollY * 0.04}px)`,
          }}
        >
          <svg width="100" height="150" viewBox="0 0 100 150" className="stroke-green-700 fill-green-200/15 stroke-2">
            {/* Modern Compact Building */}
            <rect x="5" y="80" width="40" height="65" />
            <rect x="10" y="90" width="8" height="12" />
            <rect x="27" y="90" width="8" height="12" />
            <rect x="10" y="110" width="8" height="12" />
            <rect x="27" y="110" width="8" height="12" />
            <rect x="15" y="130" width="15" height="15" />
            
            {/* Tower */}
            <rect x="55" y="70" width="25" height="75" />
            <rect x="60" y="80" width="5" height="8" />
            <rect x="70" y="80" width="5" height="8" />
            <rect x="60" y="95" width="5" height="8" />
            <rect x="70" y="95" width="5" height="8" />
            <rect x="60" y="110" width="5" height="8" />
            <rect x="70" y="110" width="5" height="8" />
            <rect x="62.5" y="125" width="10" height="15" />
          </svg>
        </div>

        {/* Prominent Center Buildings */}
        <div 
          className="absolute left-1/2 transform -translate-x-1/2 top-16 opacity-20 transition-all duration-1000 ease-out"
          style={{
            transform: `translateX(-50%) translateY(${scrollY * 0.1}px)`,
          }}
        >
          <svg width="300" height="200" viewBox="0 0 300 200" className="stroke-green-600 fill-green-100/10 stroke-2">
            {/* Main Government Building */}
            <rect x="100" y="60" width="100" height="100" />
            <polygon points="100,60 150,45 200,60" />
            
            {/* Columns */}
            <rect x="110" y="70" width="6" height="90" />
            <rect x="125" y="70" width="6" height="90" />
            <rect x="140" y="70" width="6" height="90" />
            <rect x="155" y="70" width="6" height="90" />
            <rect x="170" y="70" width="6" height="90" />
            <rect x="185" y="70" width="6" height="90" />
            
            {/* Windows */}
            <rect x="115" y="80" width="8" height="12" />
            <rect x="135" y="80" width="8" height="12" />
            <rect x="155" y="80" width="8" height="12" />
            <rect x="175" y="80" width="8" height="12" />
            
            <rect x="115" y="100" width="8" height="12" />
            <rect x="135" y="100" width="8" height="12" />
            <rect x="155" y="100" width="8" height="12" />
            <rect x="175" y="100" width="8" height="12" />
            
            {/* Main Entrance */}
            <rect x="125" y="130" width="50" height="30" />
            <polygon points="125,130 150,120 175,130" />
            
            {/* Side Buildings */}
            <rect x="30" y="100" width="60" height="60" />
            <rect x="40" y="110" width="10" height="12" />
            <rect x="60" y="110" width="10" height="12" />
            <rect x="40" y="130" width="10" height="12" />
            <rect x="60" y="130" width="10" height="12" />
            <rect x="50" y="145" width="20" height="15" />
            
            <rect x="210" y="90" width="50" height="70" />
            <rect x="220" y="100" width="8" height="10" />
            <rect x="240" y="100" width="8" height="10" />
            <rect x="220" y="120" width="8" height="10" />
            <rect x="240" y="120" width="8" height="10" />
            <rect x="225" y="140" width="18" height="15" />
          </svg>
        </div>

        {/* Bottom Left Buildings */}
        <div 
          className="absolute left-8 bottom-32 opacity-35 transition-all duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`,
          }}
        >
          <svg width="80" height="120" viewBox="0 0 80 120" className="stroke-green-500 fill-green-50/30 stroke-[1.5]">
            <rect x="10" y="70" width="25" height="45" />
            <polygon points="10,70 22.5,58 35,70" />
            <rect x="15" y="80" width="5" height="7" />
            <rect x="25" y="80" width="5" height="7" />
            <rect x="17" y="100" width="11" height="12" />
            
            <rect x="45" y="60" width="20" height="55" />
            <rect x="50" y="70" width="4" height="6" />
            <rect x="56" y="70" width="4" height="6" />
            <rect x="50" y="85" width="4" height="6" />
            <rect x="56" y="85" width="4" height="6" />
            <rect x="52" y="100" width="8" height="12" />
          </svg>
        </div>

        {/* Bottom Right Buildings */}
        <div 
          className="absolute right-8 bottom-40 opacity-30 transition-all duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.08}px)`,
          }}
        >
          <svg width="90" height="130" viewBox="0 0 90 130" className="stroke-green-700 fill-green-100/25 stroke-[1.5]">
            <rect x="15" y="80" width="30" height="45" />
            <rect x="20" y="90" width="6" height="8" />
            <rect x="33" y="90" width="6" height="8" />
            <rect x="20" y="105" width="6" height="8" />
            <rect x="33" y="105" width="6" height="8" />
            <rect x="25" y="115" width="12" height="10" />
            
            <rect x="55" y="70" width="25" height="55" />
            <polygon points="55,70 67.5,60 80,70" />
            <rect x="60" y="80" width="5" height="7" />
            <rect x="70" y="80" width="5" height="7" />
            <rect x="60" y="95" width="5" height="7" />
            <rect x="70" y="95" width="5" height="7" />
            <rect x="62" y="110" width="11" height="12" />
          </svg>
        </div>

        {/* Floating elements */}
        <div className="absolute top-24 left-16 w-4 h-4 bg-green-300/40 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-emerald-400/30 rounded-full animate-float-delayed"></div>
        <div className="absolute top-32 right-40 w-5 h-5 bg-green-400/35 rounded-full animate-bounce-slow"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 py-8">
        {/* Header */}
        <header 
          className="text-center mb-12 transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`
          }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-green-100/80 backdrop-blur-sm rounded-full text-green-800 text-sm font-medium mb-4 border border-green-200">
            <MapPin className="h-4 w-4 mr-2" />
            Municipality of Alaminos, Province of Laguna
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Digital Government
            <span className="block bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
              e-Services Portal
            </span>
          </h1>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            Explore our comprehensive digital services designed for efficient, accessible, and transparent governance.
          </p>

          {/* Quick Stats */}
          <div className="flex justify-center space-x-8 mb-8">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-2 mx-auto">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Secure</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-full mb-2 mx-auto">
                <Clock className="h-6 w-6 text-emerald-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">24/7 Access</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-teal-100 rounded-full mb-2 mx-auto">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Citizen-First</p>
            </div>
          </div>
        </header>

        {/* Services Grid */}
        <div 
          className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.05}px)`
          }}
        >
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl p-6 border border-gray-200 hover:border-green-300 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer relative overflow-hidden"
            >
              {/* Gradient Accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color}`}></div>
              
              <div className="flex justify-between items-start mb-4">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${service.color} animate-pulse`}></div>
                <ArrowRight className="text-green-600 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
              </div>
              
              <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors duration-300">
                {service.title}
              </h2>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div 
          className="text-center mt-16 transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.03}px)`
          }}
        >
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="mb-6 text-green-100">
              Access all government services from the comfort of your home. Fast, secure, and available 24/7.
            </p>
            <button className="bg-white text-green-600 font-bold py-3 px-8 rounded-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Explore All Services
            </button>
          </div>
        </div>

        {/* Footer */}
        <div 
          className="mt-12 text-center transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.02}px)`
          }}
        >
          <div className="inline-flex items-center px-6 py-3 bg-green-100/80 backdrop-blur-sm rounded-full border border-green-200">
            <div className="w-2 h-2 bg-green-600 rounded-full mr-3 animate-pulse"></div>
            <p className="text-green-800 text-sm font-medium">
              Official Municipal Portal • Secure & Verified • Powered by DCSI
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite 1s;
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite 2s;
        }
      `}</style>
    </div>
  );
};

export default AlaminosLanding;