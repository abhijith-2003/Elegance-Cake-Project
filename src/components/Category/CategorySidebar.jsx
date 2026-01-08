import React from 'react';

const CategorySidebar = () => {
  return (
    <aside className="w-full md:w-72 bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 h-fit space-y-10 sticky top-32">
      <div>
        <h3 className="text-sm font-sans font-bold text-[#1a1a1a] uppercase tracking-widest mb-6">Filters</h3>
        
        {/* Category Filter */}
        <div className="space-y-4">
          <p className="text-xs font-sans font-bold text-gray-400 uppercase tracking-tight">Category</p>
          {[
            { label: 'Chocolate Cakes', checked: false },
            { label: 'Vanilla Cakes', checked: false },
            { label: 'Fruit Cakes', checked: false },
            { label: 'Custom Designs', checked: false }
          ].map((item, i) => (
            <label key={i} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                defaultChecked={item.checked}
                className="w-4 h-4 border-gray-200 rounded text-[#1a1a1a] focus:ring-[#C19A6B]" 
              />
              <span className="text-sm font-sans text-gray-600 group-hover:text-black transition-colors">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-4">
        <p className="text-xs font-sans font-bold text-gray-400 uppercase tracking-tight">Price Range</p>
        {[
          'Under 25',
          '25 - 50',
          '50 - 100',
          'Over 100'
        ].map((range, i) => (
          <label key={i} className="flex items-center gap-3 cursor-pointer group">
            <input 
              type="radio" 
              name="price"
              className="w-4 h-4 border-gray-200 text-[#1a1a1a] focus:ring-[#C19A6B]" 
            />
            <span className="text-sm font-sans text-gray-600 group-hover:text-black transition-colors">{range}</span>
          </label>
        ))}
      </div>

      {/* Weight Filter */}
      <div className="space-y-4">
        <p className="text-xs font-sans font-bold text-gray-400 uppercase tracking-tight">Weight</p>
        {[
          '½ kg',
          '1 kg',
          '2 kg'
        ].map((weight, i) => (
          <label key={i} className="flex items-center gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              className="w-4 h-4 border-gray-200 rounded text-[#1a1a1a] focus:ring-[#C19A6B]" 
            />
            <span className="text-sm font-sans text-gray-600 group-hover:text-black transition-colors">{weight}</span>
          </label>
        ))}
      </div>

      <button className="w-full bg-[#1a1a1a] text-white py-4 rounded-xl text-xs font-sans font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg active:scale-95">
        Apply Filters
      </button>
    </aside>
  );
};

export default CategorySidebar;
