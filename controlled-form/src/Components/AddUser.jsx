import React from 'react';
import { Link } from 'react-router-dom';

const AddUser = () => {
  return (
    // h-screen and overflow-hidden ensures no scrolling
    <div className="relative h-screen w-full overflow-hidden bg-[#0a0a0c] flex items-center justify-center p-4 md:p-8">
      
      {/* Background Glows - Adjusted for mobile visibility */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] md:w-[500px] md:h-[500px] w-[300px] h-[300px] rounded-full bg-blue-600/20 blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] md:w-[600px] md:h-[600px] w-[350px] h-[350px] rounded-full bg-purple-600/20 blur-[120px] animate-pulse delay-1000"></div>
      </div>

      {/* Main Content Card */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        
        {/* Animated Badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-blue-400 text-xs md:text-sm font-medium tracking-widest uppercase animate-fade-in">
          ✨ New: Local Storage Engine v2.0
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[1.1] tracking-tight">
            Control your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              User Data.
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-xl max-w-2xl mx-auto px-4 leading-relaxed font-light">
            An elegant, responsive interface to manage your directory. 
            All data stays on your device—private, fast, and secure.
          </p>
        </div>

        {/* CTA Buttons - Responsive Stacking */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-6">
          <Link to="/home" className="w-full sm:w-auto">
            <button className="w-full sm:px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg rounded-2xl shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all transform hover:scale-105 active:scale-95">
              Launch Dashboard
            </button>
          </Link>
          
          <button className="w-full sm:px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold text-lg rounded-2xl border border-white/10 backdrop-blur-sm transition-all">
            View Source
          </button>
        </div>

        {/* Responsive Features Grid (Hidden on very small screens) */}
        <div className="hidden md:grid grid-cols-3 gap-8 mt-20 w-full border-t border-white/5 pt-10">
          <div className="text-center">
            <h3 className="text-white font-bold text-lg">Fast</h3>
            <p className="text-gray-500 text-sm">Optimized React Rendering</p>
          </div>
          <div className="text-center">
            <h3 className="text-white font-bold text-lg">Secure</h3>
            <p className="text-gray-500 text-sm">Encrypted Local Storage</p>
          </div>
          <div className="text-center">
            <h3 className="text-white font-bold text-lg">Fluid</h3>
            <p className="text-gray-500 text-sm">Responsive Tailwind UI</p>
          </div>
        </div>
      </div>

      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }}
      ></div>
    </div>
  );
};

export default AddUser;