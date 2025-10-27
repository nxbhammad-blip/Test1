import React, { useState, useEffect } from 'react';

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) { // Show after scrolling 500px
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 transform transition-transform duration-300 z-40 shadow-2xl ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <p className="text-gray-900 font-bold text-sm md:text-base hidden sm:block">
          Ready to Accelerate Your Deployments?
        </p>
        <a 
          href="#contact"
          className="bg-[#FF8800] text-black font-bold py-2 px-6 rounded-md hover:bg-orange-500 transition-colors duration-300 orange-glow w-full sm:w-auto text-center"
        >
          Get a Free Consultation
        </a>
      </div>
    </div>
  );
};

export default StickyCTA;