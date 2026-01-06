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
      {/* Header with STUDIO and Navigation */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6">
        {/* STUDIO in top-left */}
        <h1 
          className="text-2xl font-bold tracking-tight transition-colors duration-700"
          style={{ color: isDark ? '#ffffff' : '#000000' }}
        >
          STUDIO
        </h1>
        
        {/* Navigation in top-right */}
        <nav className="flex items-center gap-8">
          <button 
            className="text-sm font-medium tracking-wide transition-colors duration-700 hover:opacity-70"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            Work
          </button>
          <button 
            className="text-sm font-medium tracking-wide transition-colors duration-700 hover:opacity-70"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            About
          </button>
          <button 
            className="text-sm font-medium tracking-wide transition-colors duration-700 hover:opacity-70"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
          >
            Contact
          </button>
        </nav>
      </header>

      {/* Centered Large Hero Text */}
      <main className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div className="text-center">
          {/* First line: We craft digital */}
          <h2 
            className="font-bold tracking-tight transition-colors duration-700"
            style={{ 
              color: isDark ? '#ffffff' : '#000000',
              fontSize: '8vw',
              lineHeight: '1.1'
            }}
          >
            We craft digital
          </h2>
          
          {/* Second line: Toggle word with brackets and fixed width */}
          <div className="flex items-center justify-center">
            <button
              onClick={handleToggle}
              className="font-bold tracking-tight transition-colors duration-700 cursor-pointer hover:opacity-70"
              style={{ 
                color: isDark ? '#ffffff' : '#000000',
                fontSize: '8vw',
                lineHeight: '1.1',
                minWidth: '50vw',
                textAlign: 'center'
              }}
            >
              [{toggleWords[currentWordIndex]}]
            </button>
          </div>

          {/* View Our Work Button */}
          <button 
            className="mt-16 px-10 py-4 rounded-full text-base font-medium tracking-wide transition-all duration-700 hover:scale-105"
            style={{ 
              border: isDark ? '2px solid #ffffff' : '2px solid #000000',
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


