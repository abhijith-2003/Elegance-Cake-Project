import React from 'react';

const MobileCategories = () => {
  const categories = [
    { name: "Birthday", color: "bg-[#FDF2F8]", icon: "🎂", iconColor: "text-pink-400" },
    { name: "Wedding", color: "bg-[#F5F3FF]", icon: "💜", iconColor: "text-purple-400" },
    { name: "Cookies", color: "bg-[#FFF7ED]", icon: "🍪", iconColor: "text-orange-400" },
    { name: "Desserts", color: "bg-[#EFF6FF]", icon: "🍦", iconColor: "text-blue-400" },
  ];

  return (
    <div className="py-6">
      <div className="px-6 mb-4">
        <h3 className="text-lg font-serif text-[#2C2C2C] font-medium">Categories</h3>
      </div>
      <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar pb-2">
        {categories.map((cat, index) => (
          <div key={index} className="flex flex-col items-center flex-shrink-0 space-y-2">
            <div className={`${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm`}>
              {cat.icon}
            </div>
            <span className="text-xs font-sans text-gray-500 font-medium">{cat.name}</span>
          </div>
        ))}
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default MobileCategories;
