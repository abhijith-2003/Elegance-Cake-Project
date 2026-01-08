import React from 'react';
import { ArrowLeft, Search, ShoppingBag, User } from 'lucide-react';

const MinimalHeader = ({ onNavigate, goBack, brandName = "ÉLÉGANCE" }) => {
  return (
    <header className="w-full bg-[#FAF9F6]/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 py-6">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => goBack ? goBack() : onNavigate('home')}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} strokeWidth={1.5} className="text-[#1a1a1a]" />
          </button>
          
          <h1 className="text-xl md:text-2xl font-serif tracking-[0.2em] text-[#1a1a1a] font-light">
            {brandName}
          </h1>
        </div>

        <div className="flex items-center gap-6 md:gap-8 text-[#1a1a1a]">
          <button className="hover:opacity-60 transition-opacity">
            <ShoppingBag size={22} strokeWidth={1.5} />
          </button>
          <button className="hover:opacity-60 transition-opacity">
            <User size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default MinimalHeader;
