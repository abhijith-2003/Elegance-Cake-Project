import React from 'react';

const Hero = ({ onNavigate }) => {
  return (
    <section className="bg-primary py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Text Content */}
        <div className="flex-1 space-y-6 md:space-y-8 text-center md:text-left">
          <span className="text-[10px] md:text-[12px] font-sans tracking-[0.3em] text-[#C19A6B] uppercase font-medium">
            Handcrafted Excellence
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-[1.2] md:leading-[1.1] text-[#1a1a1a] font-light">
            Artisanal Cakes <br />
            For Life's Sweetest <br className="hidden md:block" />
            Moments
          </h2>
          
          <p className="text-[#6B7280] text-xs sm:text-sm md:text-base lg:text-lg font-sans max-w-sm md:max-w-md mx-auto md:mx-0 leading-relaxed">
            Each creation is a masterpiece, meticulously crafted with premium ingredients and timeless elegance.
          </p>
          
          <button 
            onClick={() => onNavigate('all-categories')}
            className="bg-[#1a1a1a] text-white px-8 md:px-10 py-3 md:py-4 text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase hover:bg-opacity-90 transition-all rounded-sm"
          >
            Explore Collections
          </button>
        </div>

        {/* Image Content */}
        <div className="flex-1 w-full max-w-xl">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm group">
            <img 
              src="/artisanal_cake_hero.png" 
              alt="Artisanal Signature Cake" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
