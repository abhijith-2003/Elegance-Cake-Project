import React from 'react';

const Categories = ({ onNavigate }) => {
  const categories = [
    {
      image: "https://gurgaonbakers.com/wp-content/uploads/2020/11/large-chocolaty-birthday-cake.jpg",
      title: "Wedding Cakes",
      price: "From ₹450"
    },
    {
      image: "https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp",
      title: "Birthday Cakes",
      price: "From ₹180"
    },
    {
      image: "https://theovenchef.com/wp-content/uploads/2023/08/WhatsApp-Image-2023-11-01-at-5.39.28-PM-1-scaled-e1698841246352.jpeg",
      title: "Speciality Cakes",
      price: "From ₹550"
    },
    {
      image: "https://assets.winni.in/c_limit,dpr_1,fl_progressive,q_80,w_1000/83221_yummylicious-chocolate-cake.jpeg",
      title: "Kids Favourite",
      price: "From ₹85"
    },
    {
      image: "https://i.pinimg.com/736x/50/2c/46/502c46e2317725765d83442caa6f6498.jpg",
      title: "Party Cakes",
      price: "From ₹750"
    }
  ];

  return (
    <section className="bg-primary py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center space-y-4 mb-16">
        <span className="text-[10px] font-sans tracking-[0.4em] text-[#C19A6B] uppercase font-medium">
          Our Collections
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] font-light">
          Exquisite Categories
        </h2>
      </div>

      <div className="max-w-[1440px] mx-auto overflow-x-auto pb-8 scrollbar-hide">
        <div className="flex gap-8 min-w-max px-4">
          {categories.map((category, index) => (
            <button 
              key={index} 
              onClick={() => onNavigate('category')}
              className="flex flex-col items-center text-center group cursor-pointer w-[300px] md:w-[350px] outline-none"
            >
              <div className="relative aspect-square w-full overflow-hidden mb-6">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-serif text-[#1a1a1a] font-light mb-2">
                {category.title}
              </h3>
              <p className="text-[#C19A6B] text-xs font-sans tracking-[0.1em] uppercase">
                {category.price}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
