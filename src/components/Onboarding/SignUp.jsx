import React from 'react';
import OnboardingLayout from './OnboardingLayout';
import { User, Smartphone } from 'lucide-react';

const SignUp = ({ onNavigate }) => {
  return (
    <OnboardingLayout 
      title="ÉLÉGANCE" 
      subtitle="Create your account"
      onNavigate={onNavigate}
    >
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        {/* Full Name Input */}
        <div className="space-y-3">
          <label className="block text-xs font-sans font-bold text-gray-700 tracking-tight uppercase">
            Full Name
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <User size={18} strokeWidth={1.5} />
            </span>
            <input 
              type="text" 
              placeholder="Enter your full name" 
              className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-xl focus:border-[#C19A6B] focus:ring-1 focus:ring-[#C19A6B] outline-none transition-all shadow-sm text-sm"
            />
          </div>
        </div>

        {/* Mobile Number Input */}
        <div className="space-y-3">
          <label className="block text-xs font-sans font-bold text-gray-700 tracking-tight uppercase">
            Mobile Number
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-gray-400">
              <Smartphone size={18} strokeWidth={1.5} />
            </span>
            <span className="absolute left-12 text-sm font-sans font-medium text-gray-500 border-r border-gray-100 pr-3">
              +91
            </span>
            <input 
              type="tel" 
              placeholder="Enter your mobile number" 
              maxLength={10}
              className="w-full pl-24 pr-6 py-4 bg-white border border-gray-100 rounded-xl focus:border-[#C19A6B] focus:ring-1 focus:ring-[#C19A6B] outline-none transition-all shadow-sm text-sm"
            />
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="flex items-start gap-3 py-2">
          <input 
            type="checkbox" 
            id="terms" 
            className="w-4 h-4 border-gray-100 rounded text-[#1a1a1a] focus:ring-[#C19A6B]"
          />
          <label htmlFor="terms" className=" mt-0.5 text-[10px] font-sans text-gray-500 leading-normal">
            I agree to the <a href="#" className="font-bold text-[#1a1a1a] border-b border-[#1a1a1a]">Terms & Conditions</a>
          </label>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => onNavigate('otp')}
          className="w-full bg-[#1a1a1a] text-white py-4 rounded-xl text-sm font-sans font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg mt-4"
        >
          Create Account
        </button>

        <p className="text-center text-xs font-sans text-gray-500 pt-4">
          Already have an account? <button onClick={() => onNavigate('signin')} className="text-[#C19A6B] font-bold hover:underline">Sign In</button>
        </p>
      </form>
    </OnboardingLayout>
  );
};

export default SignUp;
