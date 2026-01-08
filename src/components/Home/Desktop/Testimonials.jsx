import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      stars: 5,
      content: "The wedding cake exceeded all expectations. Not only was it visually stunning, but the taste was absolutely divine. Our guests are still talking about it months later.",
      author: "Isabella Martinez",
      role: "Wedding Client",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
      stars: 5,
      content: "Ordered a custom cake for my mother's 70th birthday. The attention to detail and the personalized message were perfect. True artistry in every bite.",
      author: "James Chen",
      role: "Celebration Client",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    {
      stars: 5,
      content: "As a corporate client, I've ordered from Élégance multiple times. Their professionalism and consistent quality make them our go-to for all company celebrations.",
      author: "Sophie Anderson",
      role: "Corporate Client",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
    }
  ];

  return (
    <section className="bg-primary py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center space-y-4 mb-16">
        <span className="text-[10px] font-sans tracking-[0.4em] text-[#C19A6B] uppercase font-medium">
          Client Stories
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] font-light">
          Moments of Joy
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-10 space-y-8 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex gap-1 text-[#C19A6B]">
              {[...Array(review.stars)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            
            <p className="text-gray-500 text-sm leading-relaxed italic">
              "{review.content}"
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className="w-12 h-12 overflow-hidden rounded-full grayscale hover:grayscale-0 transition-all duration-500">
                <img 
                  src={review.image} 
                  alt={review.author} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-sans font-semibold text-[#1a1a1a]">
                  {review.author}
                </h4>
                <p className="text-[11px] font-sans text-gray-400 tracking-wide">
                  {review.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
