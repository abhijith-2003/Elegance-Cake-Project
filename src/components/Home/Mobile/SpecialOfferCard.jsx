import React from 'react';

const SpecialOfferCard = () => {
  return (
    <div className="px-6 py-4">
      <div className="bg-[#1a1a1a] rounded-3xl p-6 relative overflow-hidden flex items-center justify-between shadow-lg">
        <div className="z-10 space-y-4">
          <div className="space-y-1">
            <h4 className="text-gray-300 text-sm font-sans tracking-wide">Today's Special</h4>
            <h3 className="text-white text-xl font-serif font-semibold">Chocolate Truffle Cake</h3>
          </div>
          <button className="bg-white text-black px-6 py-2 rounded-xl text-xs font-sans font-bold hover:bg-gray-100 transition-colors shadow-sm">
            Order Now
          </button>
        </div>
        
        <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
             <img 
               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxsOzm2AXnJ5KtyBaYDPE8x77SBRoi-TFsJA&s" 
               alt="Special Treat" 
               className="w-24 h-24 object-cover rounded-2xl shadow-xl transform rotate-6"
             />
        </div>
      </div>
    </div>
  );
};

export default SpecialOfferCard;
