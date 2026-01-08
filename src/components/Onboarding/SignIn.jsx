import React from 'react';
import OnboardingLayout from './OnboardingLayout';

const SignIn = ({ onNavigate }) => {
  return (
    <OnboardingLayout 
      title="Welcome Back" 
      subtitle="Sign in to your account to continue"
      onNavigate={onNavigate}
    >
      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-4">
          <label className="block text-xs font-sans font-light text-gray-500 tracking-tight uppercase">
            Mobile number
          </label>
          <div className="relative">
            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-sans font-medium text-gray-500 border-r border-gray-100 pr-4">
              +91
            </span>
            <input 
              type="tel" 
              placeholder="mobile number" 
              maxLength={10}
              className="w-full pl-20 pr-6 py-4 bg-white border border-gray-100 rounded-xl focus:border-[#C19A6B] focus:ring-1 focus:ring-[#C19A6B] outline-none transition-all shadow-sm text-sm"
            />
          </div>
        </div>

        <button 
          onClick={() => onNavigate('otp')}
          className="w-full bg-[#1a1a1a] text-white py-4 rounded-xl text-sm font-sans font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg"
        >
          Sign In
        </button>

        <div className="relative flex items-center justify-center py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <span className="relative bg-white px-4 text-[10px] font-sans text-gray-400 uppercase tracking-widest">or</span>
        </div>

        <button className="w-full flex items-center justify-center gap-3 py-4 border border-gray-100 rounded-xl text-sm font-sans font-medium text-gray-600 hover:bg-gray-50 transition-all shadow-sm">
          <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>

        <p className="text-center text-xs font-sans text-gray-500">
          Don't have an account? <button onClick={() => onNavigate('signup')} className="text-black font-bold hover:underline">Create Account</button>
        </p>
      </form>
    </OnboardingLayout>
  );
};

export default SignIn;
