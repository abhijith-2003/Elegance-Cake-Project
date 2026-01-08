import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const CategoryProductCard = ({ product, onNavigate }) => {
  return (
    <div 
      onClick={() => onNavigate('product-detail')}
      className="bg-white rounded-[40px] shadow-[0_15px_40px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col group border border-gray-50 transition-all duration-500 hover:shadow-[0_25px_50px_rgba(0,0,0,0.06)] hover:-translate-y-1 cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.isNew && (
          <span className="absolute top-4 right-4 bg-[#EC4899] px-3 py-1 rounded-full text-[9px] font-sans font-bold tracking-widest uppercase text-white">
            New
          </span>
        )}
      </div>

      <div className="p-8 flex flex-col items-center text-center">
        <h3 className="text-xl md:text-2xl font-serif text-[#1a1a1a] mb-2 font-normal">
          {product.title}
        </h3>
        <p className="text-gray-400 text-[11px] font-sans leading-relaxed mb-4 px-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between w-full mb-6">
          <span className="text-lg font-sans font-bold text-[#1a1a1a]">₹{product.price}</span>
          <div className="flex items-center gap-1">
             <Star size={12} fill="#EAB308" className="text-[#EAB308]" />
             <span className="text-[11px] font-sans font-medium text-gray-500">{product.rating}</span>
          </div>
        </div>

        <div className="space-y-4 w-full">
           <div className="flex flex-col items-start gap-2">
             <span className="text-[9px] font-sans text-gray-400 uppercase tracking-widest">Weight:</span>
             <div className="flex gap-2 w-full">
                {['½ kg', '1 kg', '2 kg'].map((w) => (
                  <button key={w} className={`flex-1 py-1.5 rounded-lg text-[10px] font-sans font-medium border transition-all ${w === '½ kg' ? 'bg-[#F9FAFB] border-gray-200 text-[#1a1a1a]' : 'bg-white border-gray-100 text-gray-400'}`}>
                    {w}
                  </button>
                ))}
             </div>
           </div>

           <button className="w-full bg-[#1a1a1a] text-white py-4 rounded-xl flex items-center justify-center gap-3 text-[10px] font-sans font-bold tracking-widest uppercase hover:bg-black transition-all shadow-md active:scale-95">
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryProductCard;
