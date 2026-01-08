import React from 'react';
import { Leaf, Palette, Truck } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Leaf className="text-[#C19A6B]" size={24} strokeWidth={1.5} />,
      title: "Premium Ingredients",
      description: "Only the finest organic ingredients sourced from trusted artisans worldwide."
    },
    {
      icon: <Palette className="text-[#C19A6B]" size={24} strokeWidth={1.5} />,
      title: "Bespoke Designs",
      description: "Custom creations tailored to your vision and celebration."
    },
    {
      icon: <Truck className="text-[#C19A6B]" size={24} strokeWidth={1.5} />,
      title: "Elegant Delivery",
      description: "White-glove delivery service ensuring perfection upon arrival."
    }
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 bg-[#F3EFE9] rounded-full flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-serif text-[#2C2C2C] font-light tracking-tight">
              {feature.title}
            </h3>
            <p className="text-[#6B7280] text-sm font-sans leading-relaxed max-w-[280px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
