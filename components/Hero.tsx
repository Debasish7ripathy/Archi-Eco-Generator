
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="text-center py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
        Archi-Eco Generator
      </h1>
      <p className="mt-4 text-lg md:text-xl text-primary dark:text-teal-400 font-semibold">
        AI-Powered Sustainable Architecture Design
      </p>
      <div className="mt-8 flex justify-center items-center space-x-4 md:space-x-8">
        <div className="text-center bg-white dark:bg-dark-card p-4 rounded-lg shadow-md">
          <p className="text-3xl font-bold text-primary dark:text-teal-400">95%</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">Energy Efficient</p>
        </div>
        <div className="text-center bg-white dark:bg-dark-card p-4 rounded-lg shadow-md">
          <p className="text-3xl font-bold text-primary dark:text-teal-400">50+</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">Designs Created</p>
        </div>
        <div className="text-center bg-white dark:bg-dark-card p-4 rounded-lg shadow-md">
          <p className="text-3xl font-bold text-primary dark:text-teal-400">4.9</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">User Rating</p>
        </div>
      </div>
    </header>
  );
};

export default Hero;
