import React from 'react';
import MinimalHeader from '../components/Common/MinimalHeader';
import CategorySidebar from '../components/Category/CategorySidebar';
import CategoryProductCard from '../components/Category/CategoryProductCard';
import Footer from '../components/Home/Desktop/Footer';
import { ChevronRight } from 'lucide-react';
import SortDropdown from '../components/Common/SortDropdown';

const products = [
  {
    id: 1,
    title: "Chocolate Delight Cake",
    description: "Rich chocolate cake with creamy frosting and colorful sprinkles.",
    price: "1,299",
    rating: 4.8,
    isNew: false,
    image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp"
  },
  {
    id: 2,
    title: "Strawberry Vanilla Dream",
    description: "Fluffy vanilla sponge with fresh strawberry cream and delicate chocolate shards.",
    price: "1,299",
    rating: 4.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Rainbow Celebration Cake",
    description: "Multi-layered rainbow cake with vibrant colors and smooth buttercream.",
    price: "1,299",
    rating: 4.7,
    isNew: true,
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Blueberry Velvet",
    description: "Moist velvet cake infused with fresh blueberry compote.",
    price: "1,199",
    rating: 4.6,
    isNew: false,
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Lemon Zest Chiffon",
    description: "Light and refreshing citrus cake with a tangly lemon glaze.",
    price: "999",
    rating: 4.5,
    isNew: true,
    image: "https://dy9wzeeht8myy.cloudfront.net/images/catalog/flowers/CH157A-600x600.jpeg"
  },
  {
    id: 6,
    title: "Classic Red Velvet",
    description: "Traditional red velvet recipe with premium cream cheese frosting.",
    price: "1,499",
    rating: 5.0,
    isNew: false,
    image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=600&auto=format&fit=crop"
  }
];

const CategoryPage = ({ onNavigate, goBack }) => {
  const sortOptions = ["All","Featured", "Price: Low to High", "Price: High to Low", "Newest"];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <MinimalHeader onNavigate={onNavigate} goBack={goBack} />
      
      <main className="max-w-[1440px] mx-auto px-6 lg:px-20 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[11px] font-sans text-gray-400 uppercase tracking-widest mb-12">
          <button onClick={() => onNavigate('home')} className="hover:text-black">Home</button>
          <ChevronRight size={12} />
          <span>Exquisite Categories</span>
          <ChevronRight size={12} />
          <span className="text-[#1a1a1a] font-bold">Birthday Cakes</span>
        </nav>

        {/* Page Header */}
        <div className="mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-serif text-[#1a1a1a] font-light">
            Birthday Cakes
          </h2>
          <p className="text-gray-500 text-lg font-sans font-light max-w-2xl">
            Celebrate special moments with our delicious birthday cakes, handcrafted with passion.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <CategorySidebar />

          {/* Product Listing */}
          <div className="flex-1 space-y-12">
            <div className="flex items-center justify-between pb-6 border-b border-gray-100">
               <span className="text-sm font-sans text-gray-400">Showing 6 of 24 products</span>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-sans text-gray-400 uppercase tracking-widest font-bold">Sort by:</span>
                  <SortDropdown 
                    options={sortOptions} 
                    onSelect={(val) => console.log('Sort by:', val)}
                    defaultOption="All"
                  />
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map(product => (
                <CategoryProductCard 
                  key={product.id} 
                  product={product} 
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
