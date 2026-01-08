import React from 'react';
import { Check } from 'lucide-react';

const BespokeService = () => {
  const features = [
    "Choose from 20+ premium flavors",
    "Custom weight and tier options",
    "Personalized messages and designs",
    "Consultation with pastry chef"
  ];

  return (
    <section className="bg-[#1a1a1a] py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        {/* Image Side */}
        <div className="flex-1 w-full">
          <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1024&auto=format&fit=crop" 
              alt="Master Pastry Chef at work" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content Side */}
        <div className="flex-1 space-y-10">
          <div className="space-y-4">
            <span className="text-[10px] font-sans tracking-[0.4em] text-[#C19A6B] uppercase font-medium">
              Bespoke Service
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white font-light leading-tight">
              Create Your <br className="hidden lg:block" /> 
              Signature Cake
            </h2>
          </div>

          <p className="text-gray-400 text-base md:text-lg font-sans leading-relaxed max-w-lg">
            Work directly with our master pastry chefs to design a cake that perfectly captures your vision. From flavor profiles to intricate decorations, every detail is crafted to perfection.
          </p>

          <div className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-4 text-gray-300">
                <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                  <Check size={18} className="text-[#C19A6B]" strokeWidth={2.5} />
                </div>
                <span className="text-sm font-sans tracking-wide">{feature}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button className="bg-[#C19A6B] text-white px-12 py-4 text-[10px] font-sans tracking-[0.2em] uppercase hover:bg-opacity-90 transition-all duration-300 rounded-sm font-medium">
              Start Your Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BespokeService;
