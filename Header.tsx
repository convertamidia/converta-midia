import React from 'react';

interface HeaderProps {
  onHomeClick: () => void;
  onAdminClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onHomeClick, onAdminClick }) => {
  return (
    <header className="w-full bg-brand-dark text-white p-4 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        <div className="flex items-center gap-3 cursor-pointer group select-none" onClick={onHomeClick}>
          {/* Logo SVG Recreation - Exact match to image */}
          <div className="relative w-12 h-12 flex-shrink-0">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
              {/* Outer C - Cyan - Open to right */}
              {/* Drawn from top-right to bottom-right going left (counter-clockwise) */}
              <path 
                d="M 79.1 25.6 A 38 38 0 1 0 79.1 74.4"
                stroke="#06b6d4" 
                strokeWidth="12" 
                strokeLinecap="butt"
              />
              
              {/* Inner C - White (Negative for dark mode) - Open to right */}
              <path 
                d="M 65.3 37.2 A 20 20 0 1 0 65.3 62.8"
                stroke="white" 
                strokeWidth="11" 
                strokeLinecap="butt"
              />
              
              {/* Center Ring - White */}
              <circle cx="50" cy="50" r="5" stroke="white" strokeWidth="4" fill="none" />
            </svg>
          </div>
          
          <div className="flex flex-col justify-center h-full">
            <span className="text-[10px] font-bold tracking-[0.15em] text-white uppercase leading-none mb-0.5 ml-0.5">Converta</span>
            <span className="text-2xl font-black tracking-wider text-brand-cyan uppercase leading-none">Mídia</span>
          </div>
        </div>
        
        {/* Placeholder for future nav items */}
        <div className="hidden md:flex text-sm text-gray-400 gap-4"></div>
      </div>
    </header>
  );
};