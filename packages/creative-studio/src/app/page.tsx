'use client';

import { useState } from 'react';

const toggleWords = ['experiences', 'moods'];

export default function Landing() {
  const [isDark, setIsDark] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const handleToggle = () => {
    setIsDark(!isDark);
    setCurrentWordIndex((prev) => (prev + 1) % toggleWords.length);
  };

  return (
    <div 
      className="relative h-[100dvh] w-full overflow-hidden transition-colors duration-700 ease-in-out"
      style={{ backgroundColor: isDark ? '#121212' : '#ffffff' }}
    >
      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-8">
          <button 
            className="text-sm font-medium tracking-wide transition-colors duration-700"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            Work
          </button>
          <button 
            className="text-sm font-medium tracking-wide transition-colors duration-700"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            About
          </button>
          <button 
            className="text-sm font-medium tracking-wide transition-colors duration-700"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            Contact
          </button>
        </div>
        
        {/* Dev Mode Pill */}
        <div 
          className="px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-700"
          style={{ 
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
            color: isDark ? '#ffffff' : '#000000'
          }}
        >
          Dev Mode
        </div>
      </nav>

      {/* STUDIO heading in top left corner */}
      <div className="absolute top-20 left-8 z-10">
        <h1 
          className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter transition-colors duration-700"
          style={{ color: isDark ? '#ffffff' : '#000000' }}
        >
          STUDIO
        </h1>
      </div>

      {/* Centered Hero Text */}
      <main className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div className="text-center">
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight transition-colors duration-700"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            We craft digital
          </h2>
          
          {/* Toggle Word with Fixed Width Container */}
          <div className="mt-2 flex items-center justify-center">
            <button
              onClick={handleToggle}
              className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight transition-colors duration-700 cursor-pointer hover:opacity-70"
              style={{ 
                color: isDark ? '#ffffff' : '#000000',
                width: '400px',
                textAlign: 'center'
              }}
            >
              {toggleWords[currentWordIndex]}
            </button>
          </div>

          {/* View Our Work Button */}
          <button 
            className="mt-12 px-8 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-700 hover:scale-105"
            style={{ 
              border: isDark ? '1.5px solid #ffffff' : '1.5px solid #000000',
              color: isDark ? '#ffffff' : '#000000'
            }}
          >
            View Our Work
          </button>
        </div>
      </main>
    </div>
  );
}

