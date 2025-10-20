import React from 'react';
import { PhotoIcon } from './icons';

const SplashScreen: React.FC = () => (
  <div className="fixed inset-0 bg-gray-900 flex flex-col items-center justify-center z-50 animate-fade-in">
    <div className="flex items-center gap-4 mb-4 animate-pulse">
      <PhotoIcon className="w-16 h-16 text-indigo-400" />
      <h1 className="text-6xl font-bold tracking-wider text-white">IMAGIFY</h1>
    </div>
    <div className="text-center text-gray-400 mt-4 animate-slide-in-up animation-delay-300" style={{ animationFillMode: 'backwards' }}>
      <p className="text-lg">Powered by <span className="font-semibold text-gray-300">EmityGate</span></p>
      <p className="mt-1 text-sm">Developed by <span className="font-semibold text-gray-300">WaizMarco</span></p>
    </div>
  </div>
);

export default SplashScreen;
