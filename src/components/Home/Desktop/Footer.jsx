import React from 'react';
import { Instagram, Facebook, Twitter as Pinterest } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-16">
          {/* Logo & Info */}
          <div className="space-y-8">
            <h2 className="text-2xl font-serif tracking-[0.2em] font-light">ÉLÉGANCE</h2>
            <p className="text-gray-400 text-sm font-sans leading-relaxed max-w-[240px]">
              Crafting moments of sweetness with timeless elegance since 2015.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Pinterest].map((Icon, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="w-10 h-10 border border-gray-800 rounded-full flex items-center justify-center hover:border-[#C19A6B] hover:text-[#C19A6B] transition-all duration-300"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-8">
            <h3 className="text-sm font-serif tracking-widest text-gray-100">Collections</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-sans">
              {["Wedding Cakes", "Celebration Cakes", "Petite Collection", "Custom Orders"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="space-y-8">
            <h3 className="text-sm font-serif tracking-widest text-gray-100">Information</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-sans">
              {["About Us", "Delivery Policy", "Privacy Policy", "Terms & Conditions"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h3 className="text-sm font-serif tracking-widest text-gray-100">Contact</h3>
            <div className="space-y-6 text-sm text-gray-400 font-sans leading-relaxed">
              <p>
                123 Artisan Boulevard <br />
                New York, NY 10001
              </p>
              <div className="space-y-1">
                <p>info@elegance.com</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-800 flex flex-col items-center">
          <p className="text-[11px] text-gray-500 font-sans tracking-wide">
            © 2024 Élégance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
