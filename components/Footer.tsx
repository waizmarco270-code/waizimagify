import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full bg-gray-900 border-t border-gray-800 text-center p-6 text-gray-500 text-sm mt-auto">
      <p className="mb-2">
        &copy; {currentYear} IMAGIFY. All Rights Reserved.
      </p>
      <div className="flex justify-center items-center gap-x-4 gap-y-1 flex-wrap">
          <p>Powered by <span className="font-semibold text-gray-400">EmityGate</span></p>
        <span className="hidden md:inline">|</span>
        <p>Developed by <span className="font-semibold text-gray-400">WaizMarco</span></p>
        <span className="hidden md:inline">|</span>
        <p>AI by <span className="font-semibold text-gray-400">Marco</span></p>
      </div>
    </footer>
  );
};

export default Footer;