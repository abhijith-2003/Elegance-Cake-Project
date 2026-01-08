import React from 'react';
import { Search, ShoppingBag, User, Bell } from 'lucide-react';

const Header = ({ onNavigate }) => {
  return (
    <header className="w-full bg-primary border-b border-gray-200 py-4 md:py-7">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-1 flex items-center gap-4">
          <button 
            onClick={() => onNavigate('home')} 
            className="text-xl md:text-3xl font-serif tracking-[0.2em] text-[#1a1a1a] font-light hover:opacity-70 transition-opacity"
          >
            ÉLÉGANCE
          </button>
        </div>

        {/* Desktop Navigation - Hidden on Mobile/Tablet */}
        <nav className="hidden lg:flex items-center gap-16">
          <button onClick={() => onNavigate('home')} className="text-[10px] font-sans tracking-[0.3em] text-gray-400 hover:text-black transition-colors font-medium uppercase">HOME</button>
          <button onClick={() => onNavigate('featured')} className="text-[10px] font-sans tracking-[0.3em] text-gray-400 hover:text-black transition-colors font-medium uppercase">FEATURE CAKE</button>
          <button className="text-[10px] font-sans tracking-[0.3em] text-gray-400 hover:text-black transition-colors font-medium uppercase outline-none">CONTACT</button>
        </nav>

        {/* Actions */}
        <div className="flex-1 flex justify-end items-center gap-4 md:gap-8 text-[#1a1a1a]">
          {/* Desktop Only Actions */}
          <button className="hidden md:block hover:opacity-60 transition-opacity">
            <Search size={20} strokeWidth={1.5} />
          </button>
          
          {/* Mobile Only Actions: Bell */}
          <button className="md:hidden hover:opacity-60 transition-opacity">
            <Bell size={22} strokeWidth={1.5} />
          </button>

          <button className="hover:opacity-60 transition-opacity">
            <ShoppingBag size={22} md:size={20} strokeWidth={1.5} />
          </button>
          
          {/* Desktop Only Actions: Login */}
          <button 
            onClick={() => onNavigate('signup')}
            className="hidden md:flex items-center gap-2 hover:opacity-60 transition-opacity outline-none"
          >
            <User size={20} strokeWidth={1.5} />
            <span className="text-sm font-sans font-medium tracking-tight">Login</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
