import React, { useEffect, useState } from "react";
import Navbar from "./navbar.jsx"; // Import the navbar component
import { ArrowRight, Shield, Clock, Users, MapPin } from "lucide-react";
import Logo from "../assets/alaminos-logos.png";

const EntryPage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = () => {
    // Replace with your navigation logic
    window.location.href = "/alaminos";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Enhanced Background with Green Buildings */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Mountain backdrop */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-200 to-transparent"></div>

        {/* Green Line-drawn Buildings - Left Side */}
        <div 
          className="absolute left-0 top-1/2 opacity-20 transition-all duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.3}px) translateX(${-50 + scrollY * 0.1}px)`,
            opacity: Math.min(0.4, 0.1 + scrollY * 0.002)
          }}
        >
          <svg width="200" height="300" viewBox="0 0 200 300" className="stroke-green-600 fill-none stroke-2">
            {/* Building 1 */}
            <rect x="20" y="150" width="40" height="100" />
            <polygon points="20,150 40,130 60,150" />
            <rect x="25" y="160" width="8" height="12" />
            <rect x="47" y="160" width="8" height="12" />
            <rect x="25" y="180" width="8" height="12" />
            <rect x="47" y="180" width="8" height="12" />
            <rect x="30" y="220" width="20" height="30" />
            
            {/* Building 2 */}
            <rect x="70" y="120" width="50" height="130" />
            <polygon points="70,120 95,100 120,120" />
            <rect x="75" y="130" width="10" height="15" />
            <rect x="105" y="130" width="10" height="15" />
            <rect x="75" y="160" width="10" height="15" />
            <rect x="105" y="160" width="10" height="15" />
            <rect x="85" y="200" width="20" height="25" />
            
            {/* Building 3 */}
            <rect x="130" y="180" width="30" height="70" />
            <polygon points="130,180 145,165 160,180" />
            <rect x="135" y="190" width="6" height="8" />
            <rect x="149" y="190" width="6" height="8" />
            <rect x="138" y="220" width="14" height="20" />
          </svg>
        </div>

        {/* Green Line-drawn Buildings - Right Side */}
        <div 
          className="absolute right-0 top-1/3 opacity-15 transition-all duration-700 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.2}px) translateX(${50 - scrollY * 0.08}px)`,
            opacity: Math.min(0.3, 0.08 + scrollY * 0.0015)
          }}
        >
          <svg width="180" height="250" viewBox="0 0 180 250" className="stroke-green-700 fill-none stroke-2">
            {/* Modern Building */}
            <rect x="10" y="100" width="60" height="120" />
            <rect x="15" y="110" width="12" height="18" />
            <rect x="35" y="110" width="12" height="18" />
            <rect x="53" y="110" width="12" height="18" />
            <rect x="15" y="140" width="12" height="18" />
            <rect x="35" y="140" width="12" height="18" />
            <rect x="53" y="140" width="12" height="18" />
            <rect x="25" y="180" width="20" height="30" />
            
            {/* Tower */}
            <rect x="80" y="80" width="35" height="140" />
            <rect x="85" y="90" width="8" height="12" />
            <rect x="102" y="90" width="8" height="12" />
            <rect x="85" y="110" width="8" height="12" />
            <rect x="102" y="110" width="8" height="12" />
            <rect x="85" y="130" width="8" height="12" />
            <rect x="102" y="130" width="8" height="12" />
            <rect x="90" y="180" width="15" height="25" />
            
            {/* Small House */}
            <rect x="125" y="160" width="35" height="60" />
            <polygon points="125,160 142.5,145 160,160" />
            <rect x="130" y="170" width="8" height="10" />
            <rect x="147" y="170" width="8" height="10" />
            <rect x="135" y="195" width="15" height="20" />
          </svg>
        </div>

        {/* Green Line-drawn Buildings - Center Background (More Prominent) */}
        <div 
          className="absolute left-1/2 transform -translate-x-1/2 top-1/2 opacity-25 transition-all duration-1000 ease-out"
          style={{
            transform: `translateX(-50%) translateY(${-100 + scrollY * 0.2}px)`,
            opacity: Math.min(0.4, 0.15 + scrollY * 0.003)
          }}
        >
          <svg width="500" height="300" viewBox="0 0 500 300" className="stroke-green-600 fill-none stroke-2">
            {/* Main City Hall Style Building */}
            <rect x="175" y="100" width="150" height="150" />
            <polygon points="175,100 250,70 325,100" />
            
            {/* Columns */}
            <rect x="190" y="110" width="8" height="140" />
            <rect x="210" y="110" width="8" height="140" />
            <rect x="230" y="110" width="8" height="140" />
            <rect x="250" y="110" width="8" height="140" />
            <rect x="270" y="110" width="8" height="140" />
            <rect x="290" y="110" width="8" height="140" />
            <rect x="310" y="110" width="8" height="140" />
            
            {/* Windows */}
            <rect x="200" y="120" width="12" height="18" />
            <rect x="220" y="120" width="12" height="18" />
            <rect x="240" y="120" width="12" height="18" />
            <rect x="260" y="120" width="12" height="18" />
            <rect x="280" y="120" width="12" height="18" />
            <rect x="300" y="120" width="12" height="18" />
            
            <rect x="200" y="150" width="12" height="18" />
            <rect x="220" y="150" width="12" height="18" />
            <rect x="240" y="150" width="12" height="18" />
            <rect x="260" y="150" width="12" height="18" />
            <rect x="280" y="150" width="12" height="18" />
            <rect x="300" y="150" width="12" height="18" />
            
            {/* Main Entrance */}
            <rect x="225" y="200" width="50" height="50" />
            <polygon points="225,200 250,185 275,200" />
            
            {/* Side Buildings */}
            <rect x="80" y="150" width="80" height="100" />
            <rect x="90" y="160" width="12" height="15" />
            <rect x="110" y="160" width="12" height="15" />
            <rect x="130" y="160" width="12" height="15" />
            <rect x="90" y="185" width="12" height="15" />
            <rect x="110" y="185" width="12" height="15" />
            <rect x="130" y="185" width="12" height="15" />
            <rect x="105" y="220" width="30" height="25" />
            
            <rect x="340" y="140" width="70" height="110" />
            <rect x="350" y="150" width="12" height="15" />
            <rect x="370" y="150" width="12" height="15" />
            <rect x="390" y="150" width="12" height="15" />
            <rect x="350" y="175" width="12" height="15" />
            <rect x="370" y="175" width="12" height="15" />
            <rect x="390" y="175" width="12" height="15" />
            <rect x="365" y="215" width="25" height="30" />
            
            {/* Small decorative buildings */}
            <rect x="30" y="180" width="40" height="70" />
            <polygon points="30,180 50,165 70,180" />
            <rect x="35" y="190" width="8" height="12" />
            <rect x="52" y="190" width="8" height="12" />
            <rect x="40" y="220" width="20" height="25" />
            
            <rect x="420" y="170" width="45" height="80" />
            <polygon points="420,170 442.5,155 465,170" />
            <rect x="430" y="180" width="10" height="12" />
            <rect x="445" y="180" width="10" height="12" />
            <rect x="435" y="220" width="20" height="25" />
          </svg>
        </div>

        {/* Original Town silhouette */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-center items-end space-x-2 opacity-10">
          {/* Main government building */}
          <div className="w-24 h-32 bg-gray-800 rounded-t-lg relative">
            <div className="absolute top-2 left-2 w-3 h-3 bg-gray-600 rounded opacity-80"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-gray-600 rounded opacity-80"></div>
            <div className="absolute top-8 left-2 w-3 h-3 bg-gray-600 rounded opacity-60"></div>
            <div className="absolute top-8 right-2 w-3 h-3 bg-gray-600 rounded opacity-60"></div>
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-b-[8px] border-l-transparent border-r-transparent border-b-gray-800"></div>
          </div>

          {/* Other buildings */}
          <div className="w-16 h-24 bg-gray-700 rounded-t opacity-80">
            <div className="absolute top-2 left-1 w-2 h-2 bg-gray-500 rounded opacity-60"></div>
            <div className="absolute top-2 right-1 w-2 h-2 bg-gray-500 rounded opacity-60"></div>
          </div>
          <div className="w-20 h-28 bg-gray-600 rounded-t opacity-60">
            <div className="absolute top-1 left-1 w-2 h-2 bg-gray-400 rounded opacity-40"></div>
            <div className="absolute top-1 right-1 w-2 h-2 bg-gray-400 rounded opacity-40"></div>
          </div>
          <div className="w-12 h-20 bg-gray-500 rounded-t opacity-40"></div>
          <div className="w-18 h-26 bg-gray-500 rounded-t opacity-50"></div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-6 h-6 bg-black/10 rounded-full animate-float"></div>
        <div className="absolute top-32 right-16 w-4 h-4 bg-black/5 rounded-full animate-float-delayed"></div>
        <div className="absolute top-24 right-32 w-5 h-5 bg-black/15 rounded-full animate-bounce-slow"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 min-h-[calc(100vh-140px)]">
        {/* Hero Section */}
        <div 
          className="text-center mb-12 max-w-4xl transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`
          }}
        >
          <div 
            className="inline-flex items-center px-4 py-2 bg-black/10 backdrop-blur-sm rounded-full text-gray-800 text-sm font-medium mb-6 border border-gray-300 transition-all duration-700 ease-out"
            style={{
              transform: `translateY(${scrollY * -0.05}px)`
            }}
          >
            <MapPin className="h-4 w-4 mr-2" />
            Municipality of Alaminos, Province of Laguna
          </div>

          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight transition-all duration-1000 ease-out"
            style={{
              transform: `translateY(${scrollY * -0.08}px)`
            }}
          >
            Local Government
            <span className="block bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
              Digital Services
            </span>
          </h1>

          <p 
            className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed transition-all duration-1000 ease-out"
            style={{
              transform: `translateY(${scrollY * -0.06}px)`
            }}
          >
            Your comprehensive digital gateway to efficient, transparent, and
            accessible government services. Empowering citizens through
            technology.
          </p>
        </div>

        {/* Features Grid */}
        <div 
          className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl w-full transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.04}px)`
          }}
        >
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200 hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            <Shield className="h-8 w-8 text-gray-800 mb-4" />
            <h3 className="text-gray-900 font-semibold mb-2">
              Secure & Reliable
            </h3>
            <p className="text-gray-600 text-sm">
              Government-grade security for all your transactions and personal
              data.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200 hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            <Clock className="h-8 w-8 text-gray-800 mb-4" />
            <h3 className="text-gray-900 font-semibold mb-2">24/7 Available</h3>
            <p className="text-gray-600 text-sm">
              Access services anytime, anywhere, at your convenience.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200 hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            <Users className="h-8 w-8 text-gray-800 mb-4" />
            <h3 className="text-gray-900 font-semibold mb-2">
              Citizen-Centered
            </h3>
            <p className="text-gray-600 text-sm">
              Designed with you in mind for maximum ease and efficiency.
            </p>
          </div>
        </div>

        {/* Official Services Card */}
        <div 
          className="bg-white backdrop-blur-lg rounded-2xl shadow-2xl p-8 mb-8 max-w-md w-full border border-gray-300 transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.03}px) scale(${Math.max(0.98, 1 - scrollY * 0.0001)})`
          }}
        >
          <div className="flex items-center space-x-4 mb-6">
            {/* Enhanced Seal */}
            <img
              src={Logo}
              alt="Municipality of Alaminos Logo"
              className="w-12 h-12 object-contain rounded-full shadow-lg border-2 border-white"
            />
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 leading-tight">
                Municipality of Alaminos
              </h2>
              <p className="text-sm text-gray-700 font-semibold">
                Province of Laguna
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Official Government Portal
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <div className="w-2 h-2 bg-gray-800 rounded-full mr-2"></div>
              Available Services
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                Business Permits & Licenses
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                Civil Registration Services
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                Tax Assessment & Payment
              </div>
              <div className="flex items-center text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                Building Permits & Clearances
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Access Button */}
        <button
          onClick={handleNavigate}
          className="group w-full max-w-md bg-gradient-to-r from-gray-900 to-black text-white font-bold py-4 px-8 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 active:scale-95 border border-gray-800 relative overflow-hidden"
          style={{
            transform: `translateY(${scrollY * -0.02}px)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-700 opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
          <div className="relative flex items-center justify-center">
            <span className="mr-2">Access Alaminos Services</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
        </button>

        {/* Footer */}
        <div 
          className="mt-8 text-center transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * -0.01}px)`
          }}
        >
          <div className="inline-flex items-center px-6 py-3 bg-black/10 backdrop-blur-sm rounded-full border border-gray-300">
            <div className="w-2 h-2 bg-gray-800 rounded-full mr-3 animate-pulse"></div>
            <p className="text-gray-700 text-sm font-medium">
              Official Electronic Services Portal • Secure & Verified • Powered by DCSI
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default EntryPage;