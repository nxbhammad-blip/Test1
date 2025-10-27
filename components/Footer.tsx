import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Project Next Bridge. All rights reserved.
        </p>
         <p className="text-gray-700 text-xs mt-1 font-mono">
          Exit code 0
        </p>
      </div>
    </footer>
  );
};

export default Footer;