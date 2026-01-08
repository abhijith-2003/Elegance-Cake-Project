import React, { useState } from 'react';
import { ArrowLeft, RotateCw } from 'lucide-react';

const OTPVerification = ({ onNavigate }) => {
  const [rotation, setRotation] = useState(0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-6 relative">
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('signin')}
        className="absolute top-12 left-12 p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <ArrowLeft size={24} strokeWidth={1.5} className="text-[#1a1a1a]" />
      </button>

      {/* Brand Header */}
      <div className="text-center mb-12 space-y-2">
        <h1 className="text-4xl font-serif tracking-[0.2em] text-[#1a1a1a] font-light">
          ÉLÉGANCE
        </h1>
        <p className="text-gray-400 text-sm font-sans tracking-wide">
          Sign in to your account
        </p>
      </div>

      {/* Verification Card */}
      <div className="w-full max-w-lg bg-white rounded-[32px] p-12 shadow-[0_10px_40px_rgba(0,0,0,0.02)] border border-gray-100">
        <div className="space-y-10">
          <div className="space-y-4 text-center">
             <label className="block text-xs font-sans font-light text-gray-500 uppercase">
              OTP Verification
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Enter OTP" 
                maxLength={6}
                className="w-full px-8 py-5 bg-[#F9FAFB] border border-gray-100 rounded-2xl focus:border-[#C19A6B] focus:ring-1 focus:ring-[#C19A6B] outline-none transition-all text-sm text-center tracking-[0.5em] font-medium"
              />
              <button 
                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C19A6B] transition-colors outline-none"
                onClick={(e) => {
                  e.preventDefault();
                  setRotation(prev => prev + 360);
                }}
              >
                <div 
                  className="transition-transform duration-500 ease-in-out"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  <RotateCw size={18} strokeWidth={1.5} />
                </div>
              </button>
            </div>
          </div>

          <button 
             onClick={() => onNavigate('home')}
             className="w-full bg-[#1a1a1a] text-white py-5 rounded-2xl text-sm font-sans font-bold tracking-widest uppercase hover:bg-black transition-all shadow-xl"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
