
import React from 'react';
import { PhotoIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center">
        <PhotoIcon className="w-8 h-8 mr-3 text-indigo-400"/>
        <h1 className="text-2xl font-bold tracking-wider text-white">IMAGIFY</h1>
      </div>
    </header>
  );
};

export default Header;
