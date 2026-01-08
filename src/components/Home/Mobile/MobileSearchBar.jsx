import React from 'react';
import { Search } from 'lucide-react';

const MobileSearchBar = () => {
  return (
    <div className="px-6 py-4">
      <div className="relative flex items-center bg-[#F3F4F6] rounded-2xl px-4 py-3">
        <Search className="text-gray-400 mr-3" size={20} strokeWidth={2} />
        <input 
          type="text" 
          placeholder="Search for cakes..." 
          className="bg-transparent w-full text-sm font-sans focus:outline-none text-gray-700"
        />
      </div>
    </div>
  );
};

export default MobileSearchBar;
