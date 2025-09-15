import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-sm shadow-md z-50">
      <div className="container mx-auto px-4 h-16 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Archi-Eco Generator
        </h1>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
