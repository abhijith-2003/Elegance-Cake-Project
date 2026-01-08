import React from 'react';

const MobileProductList = () => {
  const products = [
    {
      name: "Red Velvet Delight",
      price: "₹200",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStX_ebPIn8pSj9qrWmfmqibl56pkIYR4u2Uw&s"
    },
    {
      name: "Tiramisu Supreme",
      info: "Italian classic with mascarpone",
      price: "₹500",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Black Forest",
      info: "Chocolate sponge with cherries",
      price: "₹500",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <div className="py-6">
      <div className="px-6 flex justify-between items-center mb-6">
        <h3 className="text-lg font-serif text-[#2C2C2C] font-medium">Featured Cake</h3>
        <button className="text-xs font-sans font-semibold text-gray-900 tracking-tight">View All</button>
      </div>
      
      <div className="space-y-4 px-6 pb-24">
        {products.map((product, index) => (
          <div key={index} className="flex items-center bg-white p-4 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-50 border-opacity-50">
            <div className="w-20 h-20 rounded-2xl overflow-hidden mr-4 flex-shrink-0">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="text-sm font-sans font-bold text-gray-800">{product.name}</h4>
              {product.info && <p className="text-[10px] text-gray-400 font-sans leading-tight">{product.info}</p>}
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm font-sans font-bold text-gray-900">{product.price}</span>
                <button className="bg-[#1a1a1a] text-white text-[10px] px-5 py-1.5 rounded-lg font-bold hover:bg-black transition-colors shadow-sm">
                    Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileProductList;
