
import React, { type ReactNode } from 'react';

interface TerminalWindowProps {
  children: ReactNode;
  title?: string;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({ children, title = "bash" }) => {
  return (
    <div className="border border-gray-700 rounded-lg shadow-lg bg-[#161B22] overflow-hidden">
      <div className="bg-gray-800 px-4 py-2 flex items-center border-b border-gray-700">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-grow text-center text-sm text-gray-400">{title}</div>
      </div>
      <div className="p-4 md:p-6">
        {children}
      </div>
    </div>
  );
};

export default TerminalWindow;
