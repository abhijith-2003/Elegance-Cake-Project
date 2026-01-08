import React from 'react';
import { Home, Grid, ShoppingCart, List, User } from 'lucide-react';

const BottomNavigation = () => {
  const navItems = [
    { icon: <Home size={22} />, label: "Home", active: true },
    { icon: <Grid size={22} />, label: "Categories" },
    { icon: <ShoppingCart size={22} />, label: "Cart" },
    { icon: <List size={22} />, label: "Orders" },
    { icon: <User size={22} />, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-between items-end px-4 py-2 pb-6 z-50">
      {navItems.map((item, index) => (
        <button key={index} className={`flex flex-col items-center space-y-1 flex-1 ${item.active ? 'text-black' : 'text-gray-400 opacity-60'}`}>
          <div className="p-1">
            {item.icon}
          </div>
          <span className="text-[10px] font-sans font-semibold tracking-tight">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default BottomNavigation;
