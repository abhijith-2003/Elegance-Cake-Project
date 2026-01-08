import React from 'react';

const Newsletter = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] font-light">
            Begin Your Sweet Journey
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans leading-relaxed max-w-2xl mx-auto">
            Join our community of discerning clients who appreciate the finest things in life. Subscribe to receive exclusive offers and first access to new collections.
          </p>
        </div>

        <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full sm:flex-1 border border-gray-100 bg-[#FAF9F6] px-6 py-4 text-sm font-sans focus:outline-none focus:border-[#C19A6B] transition-colors rounded-sm"
            required
          />
          <button 
            type="submit" 
            className="w-full sm:w-auto bg-[#2C2C2C] text-white px-10 py-4 text-[11px] font-sans tracking-[0.2em] uppercase hover:bg-black transition-all duration-300 rounded-sm font-medium"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
