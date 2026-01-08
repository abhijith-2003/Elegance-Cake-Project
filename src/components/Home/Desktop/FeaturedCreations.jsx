import React from 'react';

const FeaturedCreations = ({onNavigate}) => {
  const products = [
    {
      name: "Noir Elegance",
      description: "Dark Chocolate Truffle",
      price: "₹ 165",
      image: "/noir_elegance.png"
    },
    {
      name: "Rose Blanc",
      description: "Vanilla Rose Infusion",
      price: "₹ 145",
      image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Verdant Dream",
      description: "Pistachio Delight",
      price: "₹ 155",
      image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Crimson Velvet",
      description: "Classic Red Velvet",
      price: "₹ 135",
      image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section className="bg-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center space-y-4 mb-16">
        <span className="text-[10px] font-sans tracking-[0.4em] text-[#C19A6B] uppercase font-medium">
          Signature Selection
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] font-light">
          Featured Creations
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((product, index) => (
          <div key={index} className="flex flex-col group cursor-pointer">
            <div className="relative aspect-square overflow-hidden mb-6 rounded-sm bg-gray-50">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-serif text-[#1a1a1a] font-light">
                {product.name}
              </h3>
              <p className="text-gray-400 text-xs font-sans">
                {product.description}
              </p>
              <p className="text-[#C19A6B] text-sm font-sans mt-2">
                {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex justify-center">
        <button onClick={() => onNavigate('featured')} className="border border-[#1a1a1a] text-[#1a1a1a] px-12 py-4 text-[10px] font-sans tracking-[0.2em] uppercase hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 rounded-sm">
          View All Collections
        </button>
      </div>
    </section>
  );
};

export default FeaturedCreations;
