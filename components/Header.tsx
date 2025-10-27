import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 sticky top-0 z-50 border-b border-gray-200 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900 font-mono">
          <span className="text-[#FF8800]">$</span> Project_Next_Bridge
        </h1>
        <a 
          href="#contact"
          className="bg-[#FF8800] text-black font-bold py-2 px-4 rounded-md hover:bg-orange-500 transition-colors duration-300 text-sm hidden sm:block"
        >
          ./contact-us
        </a>
      </div>
    </header>
  );
};

export default Header;