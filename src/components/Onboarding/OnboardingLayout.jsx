import React from 'react';

const OnboardingLayout = ({ children, title, subtitle, onNavigate }) => {
  return (
    <div className="min-h-screen flex bg-[#FAF9F6]">
      {/* Left Panel - Brand Showcase */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F7F3EB] flex-col items-center justify-center p-20 relative overflow-hidden">
        <div className="z-10 text-center space-y-8 max-w-md">
          <button onClick={() => onNavigate('home')} className="text-4xl font-serif tracking-[0.2em] text-[#1a1a1a] font-light hover:opacity-70 transition-opacity">
            ÉLÉGANCE
          </button>
          <p className="text-[#6B7280] text-lg font-light">
            Handcrafted with passion, served with elegance. Experience the finest artisanal cakes made from premium ingredients.
          </p>
          
          <div className="flex justify-center gap-8 mt-12">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp" alt="Premium" className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-sans tracking-widest text-gray-400 uppercase">Premium</span>
            </div>
            <div className="text-center space-y-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTISptptNMXJPRUo9UG0OwXm6XSY4bFjrHaiQ&s" alt="Fresh" className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-sans tracking-widest text-gray-400 uppercase">Fresh</span>
            </div>
          </div>
        </div>
        
        {/* Subtle Decorative Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#C19A6B] opacity-5 rounded-full blur-3xl"></div>
      </div>

      {/* Right Panel - Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-white relative">
        {/* Guest Mode Button - Top Right */}
        <button 
          onClick={() => onNavigate('home')}
          className="absolute top-8 right-8 bg-[#1a1a1a] text-white px-4 py-2 rounded-full text-[10px] font-sans tracking-widest uppercase flex items-center gap-2 hover:bg-opacity-90 transition-all shadow-sm outline-none"
        >
          <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
             <div className="w-2 h-2 rounded-full bg-[#1a1a1a]"></div>
          </div>
          Guest Mode
        </button>

        <div className="w-full max-w-md space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-serif text-[#1a1a1a] font-light">{title}</h2>
            <p className="text-[#6B7280] text-sm font-sans font-light tracking-wide">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default OnboardingLayout;
