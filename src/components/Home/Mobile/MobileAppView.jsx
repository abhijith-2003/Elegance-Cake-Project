import React from 'react';
import MobileSearchBar from './MobileSearchBar';
import MobileCategories from './MobileCategories';
import SpecialOfferCard from './SpecialOfferCard';
import MobileProductList from './MobileProductList';
import BottomNavigation from './BottomNavigation';

const MobileAppView = () => {
  return (
    <div className="bg-[#FFFFFF] min-h-screen relative md:hidden">
      {/* Header section is already in Header.jsx, adjusted for mobile */}
      
      <div className="pt-4 space-y-2">
        <div className="px-6 space-y-2 text-center">
            <h1 className="text-3xl font-serif text-[#2C2C2C] font-medium leading-tight">Artisanal Delights</h1>
            <p className="text-sm font-sans text-gray-400 font-medium">Handcrafted with love, delivered fresh</p>
        </div>
        
        <MobileSearchBar />
        <MobileCategories />
        <SpecialOfferCard />
        <MobileProductList />
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default MobileAppView;
