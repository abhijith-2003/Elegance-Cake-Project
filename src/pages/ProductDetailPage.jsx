import React, { useState } from 'react';
import MinimalHeader from '../components/Common/MinimalHeader';
import Footer from '../components/Home/Desktop/Footer';
import { Star, Minus, Plus, Calendar, Clock, ShoppingCart, Heart, Truck, CheckCircle, RefreshCcw } from 'lucide-react';

const ProductDetailPage = ({ onNavigate, goBack }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState('½ kg');
  const [mainImage, setMainImage] = useState("https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp");

  const product = {
    title: "Chocolate Birthday Cake",
    rating: 5,
    reviews: 127,
    status: "In Stock",
    description: "An exquisite masterpiece of rich Belgian chocolate layers, infused with premium cocoa and crowned with delicate gold leaf. Each bite reveals velvety truffle ganache between moist chocolate sponge, creating an unforgettable symphony of flavors.",
    ingredients: ["Belgian Chocolate", "Fresh Cream", "Organic Eggs", "Pure Vanilla", "24K Gold Leaf", "Dutch Cocoa"],
    weights: [
      { size: '½ kg', price: '445' },
      { size: '1 kg', price: '885' },
      { size: '2 kg', price: '1660' }
    ],
    gallery: [
      "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp",
      "https://gurgaonbakers.com/wp-content/uploads/2020/11/large-chocolaty-birthday-cake.jpg",
      "https://assets.oyegifts.com/flowers-n-gifts/vendordata/product/mango-cake-121.jpg",
      "https://dy9wzeeht8myy.cloudfront.net/images/catalog/flowers/CH157A-600x600.jpeg"
    ]
  };

  const relatedProducts = [
    { title: "Vanilla Celebration Cake", price: "799", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=400&auto=format&fit=crop" },
    { title: "Red Velvet Delight", price: "999", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=400&auto=format&fit=crop" },
    { title: "Strawberry Dream", price: "899", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=400&auto=format&fit=crop" },
    { title: "Black Forest Classic", price: "1,199", image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <MinimalHeader onNavigate={onNavigate} goBack={goBack} />

      <main className="max-w-[1440px] mx-auto px-6 lg:px-20 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          {/* Left: Product Gallery - Sticky on Desktop */}
          <div className="flex-1 space-y-6 lg:sticky lg:top-32 h-fit mb-12 lg:mb-0">
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-gray-50 shadow-[0_30px_60px_rgba(0,0,0,0.05)] border border-gray-100">
              <img src={mainImage} alt={product.title} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.gallery.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setMainImage(img)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${mainImage === img ? 'border-[#C19A6B] scale-95 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex-1 space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-[#C19A6B] uppercase">Signature Collection</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1a1a1a] font-light leading-tight">{product.title}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < product.rating ? "#EAB308" : "none"} className={i < product.rating ? "text-[#EAB308]" : "text-gray-200"} />
                  ))}
                  <span className="text-[11px] font-sans text-gray-400 ml-1">({product.reviews} reviews)</span>
                </div>
                <span className="text-[11px] font-sans font-bold text-green-500 uppercase tracking-widest">{product.status}</span>
              </div>
            </div>

            <p className="text-gray-500 text-base md:text-lg font-sans font-light leading-relaxed">{product.description}</p>

            <div className="space-y-4">
              <h4 className="text-xs font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">Premium Ingredients</h4>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="px-5 py-2.5 bg-gray-50 text-[10px] font-sans font-medium text-gray-500 rounded-full border border-gray-100">{ing}</span>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">Select Weight</h4>
              <div className="grid grid-cols-3 gap-4">
                {product.weights.map((w) => (
                  <button 
                    key={w.size}
                    onClick={() => setSelectedWeight(w.size)}
                    className={`flex flex-col items-center gap-1 py-4 px-2 rounded-2xl border-2 transition-all ${selectedWeight === w.size ? 'border-[#1a1a1a] bg-white shadow-xl scale-105' : 'border-gray-50 bg-white text-gray-400 hover:border-gray-200'}`}
                  >
                    <span className="text-[11px] font-sans font-bold uppercase">{w.size}</span>
                    <span className="text-sm font-sans font-bold text-[#1a1a1a]">₹{w.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-8">
               <div className="space-y-4">
                 <h4 className="text-xs font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">Quantity</h4>
                 <div className="flex items-center gap-6 bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400 hover:text-black transition-colors"><Minus size={16} /></button>
                    <span className="text-sm font-sans font-bold w-4 text-center">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="text-gray-400 hover:text-black transition-colors"><Plus size={16} /></button>
                 </div>
               </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">Custom Message <span className="text-gray-300 font-normal normal-case ml-1">(Optional)</span></h4>
              <textarea 
                placeholder="Add a personalized message to your cake..." 
                className="w-full bg-white border border-gray-100 rounded-3xl p-6 text-sm outline-none focus:border-[#C19A6B] transition-all min-h-[120px] shadow-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-4">
                  <h4 className="text-xs font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">Delivery Date</h4>
                  <div className="relative group">
                    <input type="text" placeholder="mm/dd/yyyy" className="w-full pl-6 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-sm outline-none focus:border-[#C19A6B] group-focus-within:border-[#C19A6B] shadow-sm" />
                    <Calendar size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#C19A6B]" />
                  </div>
               </div>
               <div className="space-y-4">
                  <h4 className="text-xs font-sans font-bold text-[#1a1a1a] uppercase tracking-widest">Delivery Time</h4>
                  <div className="relative group">
                    <select className="w-full pl-6 pr-12 py-4 bg-white border border-gray-100 rounded-2xl text-sm outline-none focus:border-[#C19A6B] appearance-none shadow-sm">
                      <option>9:00 AM - 12:00 PM</option>
                      <option>12:00 PM - 3:00 PM</option>
                      <option>3:00 PM - 6:00 PM</option>
                      <option>6:00 PM - 9:00 PM</option>
                    </select>
                    <Clock size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none group-focus-within:text-[#C19A6B]" />
                  </div>
               </div>
            </div>

            <button className="w-full bg-[#1a1a1a] text-white py-6 rounded-3xl flex items-center justify-center gap-4 text-xs font-sans font-bold tracking-[0.2em] uppercase hover:bg-black transition-all shadow-2xl active:scale-95">
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <div className="grid grid-cols-3 gap-8 py-10 border-t border-gray-50 mt-10">
               {[
                 { icon: Truck, label: "Free Delivery", sub: "Orders above ₹450" },
                 { icon: CheckCircle, label: "100% Fresh", sub: "Quality Guaranteed" },
                 { icon: RefreshCcw, label: "Same Day", sub: "Available" }
               ].map((item, i) => (
                 <div key={i} className="flex flex-col items-center text-center space-y-2">
                   <item.icon size={20} className="text-[#1a1a1a]" strokeWidth={1.5} />
                   <div className="space-y-1">
                     <p className="text-[10px] font-sans font-bold text-[#1a1a1a] uppercase tracking-tight">{item.label}</p>
                     <p className="text-[9px] font-sans text-gray-400">{item.sub}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* You Might Also Like Section */}
        <section className="mt-32 pt-20 border-t border-gray-100">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a] mb-2">You Might Also Like</h2>
            <div className="h-0.5 w-20 bg-[#C19A6B]"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {relatedProducts.map((p, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-50 mb-6 shadow-sm">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <button className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-[#D9777F] transition-all">
                    <Heart size={18} />
                  </button>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-serif text-[#1a1a1a]">{p.title}</h3>
                  <p className="text-sm font-sans font-bold text-[#1a1a1a]">₹{p.price}</p>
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

export default ProductDetailPage;
