
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          AI Virtual Try-On Studio
        </h1>
        <p className="text-gray-400 mt-1">Powered by Gemini Nano Banana</p>
      </div>
    </header>
  );
};
