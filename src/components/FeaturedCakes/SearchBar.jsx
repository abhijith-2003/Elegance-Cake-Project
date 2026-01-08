import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="max-w-xl mx-auto mb-20 px-6">
      <div className="relative group">
        <input 
          type="text" 
          placeholder="Search for your favorite cake..." 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-16 pr-8 py-5 bg-white border border-gray-100 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] outline-none focus:border-[#C19A6B] focus:ring-1 focus:ring-[#C19A6B] transition-all font-sans text-sm text-gray-700"
        />
        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#C19A6B] transition-colors">
          <Search size={22} strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
};

export default SearchBar;
