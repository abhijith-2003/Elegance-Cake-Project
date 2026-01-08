import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const SortDropdown = ({ options, onSelect, defaultOption }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(defaultOption || options[0]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
    onSelect(option);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-white border border-gray-100 px-5 py-2.5 rounded-full text-sm font-serif text-[#1a1a1a] hover:border-[#C19A6B] transition-all transition-duration-300 outline-none group"
      >
        <span className="font-light tracking-wide">{selected}</span>
        <ChevronDown 
          size={16} 
          className={`text-gray-400 group-hover:text-[#C19A6B] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          strokeWidth={1.5}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-50 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] py-3 z-[60] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(option)}
              className={`w-full text-left px-6 py-2.5 text-xs font-sans tracking-wide transition-colors ${
                selected === option 
                  ? 'text-[#C19A6B] bg-gray-50/50 font-bold' 
                  : 'text-gray-500 hover:text-black hover:bg-gray-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SortDropdown;
