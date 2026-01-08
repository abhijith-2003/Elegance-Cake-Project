import React from 'react';
import MinimalHeader from '../components/Common/MinimalHeader';
import Footer from '../components/Home/Desktop/Footer';
import { Heart, Search, ShoppingBag, Eye, Users, Leaf, PenTool } from 'lucide-react';

const CategoryCard = ({ category, onNavigate }) => (
  <div className="bg-white rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.03)] overflow-hidden border border-gray-50 flex flex-col group transition-all duration-500 hover:shadow-[0_30px_70px_rgba(0,0,0,0.1)] hover:-translate-y-2">
    <div className="relative aspect-[16/10] overflow-hidden">
      <img src={category.image} alt={category.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
    </div>
    <div className="p-10 flex flex-col items-center text-center space-y-4">
      <h3 className="text-2xl font-serif text-[#1a1a1a] font-normal">{category.title}</h3>
      <p className="text-gray-400 text-xs font-sans leading-relaxed px-4 line-clamp-2 italic font-light">{category.description}</p>
      <button 
        onClick={() => onNavigate('category')}
        className="w-full mt-4 bg-[#1a1a1a] text-white py-4 rounded-xl flex items-center justify-center gap-3 text-[10px] font-sans font-bold tracking-[0.2em] uppercase hover:bg-black transition-all shadow-lg active:scale-95"
      >
        <Eye size={14} />
        View Products
      </button>
    </div>
  </div>
);

const AllCategoriesPage = ({ onNavigate, goBack }) => {
  const categories = [
    {
      title: "Wedding Cakes",
      description: "Elegant multi-tier masterpieces designed to make your special day unforgettable.",
      image: "https://dy9wzeeht8myy.cloudfront.net/images/catalog/flowers/CH157A-600x600.jpeg"
    },
    {
      title: "Birthday Cakes",
      description: "Celebrate life's precious moments with our custom birthday cake creations.",
      image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp"
    },
    {
      title: "Kids Favourite Cakes",
      description: "Whimsical and fun designs that bring joy and smiles to little ones.",
      image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Pastries",
      description: "Delicate French-inspired pastries perfect for any hour of day.",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Cupcakes Cakes",
      description: "Miniature joy in every bite, perfect for gifting or personal treats.",
      image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <MinimalHeader onNavigate={onNavigate} goBack={goBack} />

      <main className="max-w-[1440px] mx-auto px-6 lg:px-20 py-24">
        <div className="text-center space-y-6 mb-24">
          <h1 className="text-5xl md:text-7xl font-serif text-[#1a1a1a] font-light tracking-tight">Explore Our Cake Categories</h1>
          <p className="text-gray-400 text-base md:text-lg font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Discover our handcrafted collection of premium cakes, each made with love and the finest ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {categories.map((cat, idx) => (
            <div key={idx} className={idx === categories.length - 1 ? 'md:col-span-2 md:mx-auto md:max-w-xl w-full' : ''}>
              <CategoryCard category={cat} onNavigate={onNavigate} />
            </div>
          ))}
        </div>

        <section className="mt-40 border-t border-gray-100 pt-32 text-center pb-20">
          <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a] mb-16">Why Choose Sweet ÉLÉGANCE?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            {[
              { icon: Heart, title: "Made with Love", desc: "Every cake is crafted with passion and attention to detail" },
              { icon: Leaf, title: "Fresh Ingredients", desc: "Only the finest, freshest ingredients make it into our cakes" },
              { icon: PenTool, title: "Custom Designs", desc: "Personalized creations tailored to your unique vision" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white shadow-xl">
                  <feature.icon size={24} strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-base font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">{feature.title}</h4>
                  <p className="text-gray-400 text-sm font-sans leading-relaxed max-w-[240px]">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AllCategoriesPage;
