import React, { useState } from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const CakeCard = ({ cake }) => {
  const [selectedWeight, setSelectedWeight] = useState('½ kg');

  const weights = ['½ kg', '1 kg', '2 kg'];

  return (
    <div className="bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col h-full group transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
      {/* Image Section */}
      <div className="relative h-[300px] overflow-hidden">
        <img 
          src={cake.image} 
          alt={cake.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {cake.badge && (
          <span className={`absolute top-6 right-6 px-4 py-1.5 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase text-white shadow-lg ${
            cake.badge === 'Bestseller' ? 'bg-[#D9777F]' : 
            cake.badge === 'Popular' ? 'bg-[#EAB308]' : 'bg-[#EC4899]'
          }`}>
            {cake.badge}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl md:text-3xl font-serif text-[#1a1a1a] mb-4 font-normal">
          {cake.title}
        </h3>
        
        <p className="text-gray-500 text-sm font-sans leading-relaxed mb-6 line-clamp-3">
          {cake.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              fill={i < Math.floor(cake.rating) ? "#EAB308" : "none"} 
              className={i < Math.floor(cake.rating) ? "text-[#EAB308]" : "text-gray-200"}
            />
          ))}
          <span className="text-[11px] font-sans text-gray-400 ml-2">
            ({cake.reviews} reviews)
          </span>
        </div>

        {/* Weight Selection */}
        <div className="space-y-3 mb-8">
          <p className="text-[10px] font-sans text-gray-400 uppercase tracking-widest font-medium">
            Select Weight:
          </p>
          <div className="flex gap-3">
            {weights.map((weight) => (
              <button
                key={weight}
                onClick={() => setSelectedWeight(weight)}
                className={`flex-1 py-2.5 rounded-full text-[11px] font-sans font-bold transition-all border ${
                  selectedWeight === weight 
                    ? 'bg-white border-[#1a1a1a] text-[#1a1a1a] shadow-md scale-105' 
                    : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'
                }`}
              >
                {weight}
              </button>
            ))}
          </div>
        </div>

        {/* Price and Add to Cart */}
        <div className="mt-auto space-y-6">
          <div className="text-sm font-sans text-[#1a1a1a]">
            <span className="font-bold text-lg">₹{cake.price}</span>
            <span className="text-gray-400">/ {selectedWeight}</span>
          </div>

          <button className="w-full bg-[#1a1a1a] text-white py-4 rounded-2xl flex items-center justify-center gap-3 text-xs font-sans font-bold tracking-widest uppercase hover:bg-black transition-all shadow-xl active:scale-95">
            <ShoppingCart size={16} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CakeCard;
