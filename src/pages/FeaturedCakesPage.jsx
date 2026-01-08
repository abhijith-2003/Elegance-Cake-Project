import React, { useState } from 'react';
import Header from '../components/Home/Desktop/Header';
import Footer from '../components/Home/Desktop/Footer';
import SearchBar from '../components/FeaturedCakes/SearchBar';
import CakeCard from '../components/FeaturedCakes/CakeCard';

const cakesData = [
  {
    id: 1,
    title: "Chocolate Truffle",
    description: "Rich chocolate sponge layered with velvety truffle cream and topped with chocolate ganache",
    price: 200,
    rating: 5,
    reviews: 248,
    image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp",
    badge: "Bestseller"
  },
  {
    id: 2,
    title: "Red Velvet Dream",
    description: "Classic red velvet layers with smooth cream cheese frosting and a hint of cocoa",
    price: 200,
    rating: 5,
    reviews: 192,
    image: "https://dy9wzeeht8myy.cloudfront.net/images/catalog/flowers/CH157A-600x600.jpeg",
    badge: "Popular"
  },
  {
    id: 3,
    title: "Strawberry Bliss",
    description: "Fresh vanilla sponge with strawberry compote and whipped cream, topped with fresh berries",
    price: 200,
    rating: 5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop",
    badge: "New"
  },
  {
    id: 4,
    title: "Vanilla Elegance",
    description: "Light and airy vanilla sponge filled with Madagascar vanilla bean cream and topped with white chocolate shards",
    price: 180,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=600&auto=format&fit=crop",
    badge: null
  },
  {
    id: 5,
    title: "Mango Delight",
    description: "Seasonal fresh mangoes pureed into a silky mousse, layered with vanilla sponge and topped with mango slices",
    price: 250,
    rating: 4.9,
    reviews: 86,
    image: "https://assets.oyegifts.com/flowers-n-gifts/vendordata/product/mango-cake-121.jpg",
    badge: "Seasonal"
  },
  {
    id: 6,
    title: "Caramel Crunch",
    description: "Decadent caramel sauce swirled between layers of toffee-flavored sponge, encrusted with crushed pralines",
    price: 220,
    rating: 4.7,
    reviews: 142,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPXO05PnD6DNd2A2gGLVuwhLZQnIIqwsJVlg&s",
    badge: null
  }
];

const FeaturedCakesPage = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCakes = cakesData.filter(cake => 
    cake.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cake.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Header onNavigate={onNavigate} />
      
      <main className="pt-24 pb-32">
        {/* Hero Section of the Page */}
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-serif text-[#1a1a1a] font-light tracking-tight">
            Featured Cakes
          </h1>
          <p className="text-gray-400 text-lg font-sans font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Our most loved and best-selling cakes, handcrafted with the finest ingredients for your special moments.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={setSearchTerm} />

        {/* Grid Section */}
        <div className="max-w-7xl mx-auto px-6">
          {filteredCakes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
              {filteredCakes.map(cake => (
                <CakeCard key={cake.id} cake={cake} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4">
              <p className="text-2xl font-serif text-gray-400 font-light italic">No cakes found matching your search.</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="text-[#C19A6B] font-sans text-sm tracking-widest uppercase border-b border-[#C19A6B] pb-1"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturedCakesPage;
