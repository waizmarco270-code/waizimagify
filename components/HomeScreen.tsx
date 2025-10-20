import React, { useState, useCallback } from 'react';
import { fileToImageFile } from '../utils/fileUtils';
import type { ImageFile } from '../types';
import { UploadIcon, CpuChipIcon, PaintBrushIcon, RocketLaunchIcon } from './icons';

interface HomeScreenProps {
  onImageUpload: (file: ImageFile) => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; delay: string }> = ({ icon, title, children, delay }) => (
    <div className={`bg-gray-800/50 p-6 rounded-xl animate-slide-in-up ${delay}`} style={{ animationFillMode: 'backwards' }}>
        <div className="flex items-center justify-center w-12 h-12 bg-indigo-600/30 text-indigo-300 rounded-lg mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{children}</p>
    </div>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setError(null);
      try {
        const imageFile = await fileToImageFile(file);
        onImageUpload(imageFile);
      } catch (err) {
        setError('Could not process the image file. Please try another one.');
      }
    } else {
      setError('Please upload a valid image file (e.g., PNG, JPG, WEBP).');
    }
  }, [onImageUpload]);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full text-center animate-fade-in">
      <div className="bg-gradient-to-r from-gray-900 via-indigo-900/30 to-gray-900 p-12 rounded-3xl animate-gradient mb-12">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-slide-in-up">
          Unleash Your Creativity
        </h1>
        <p className="text-lg md:text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8 animate-slide-in-up animation-delay-300" style={{ animationFillMode: 'backwards' }}>
          IMAGIFY is your AI-powered co-creator. Edit photos with natural language, generate stunning visuals from text, and bring your ideas to life in seconds.
        </p>
        
        <div className="w-full max-w-2xl mx-auto animate-slide-in-up animation-delay-500" style={{ animationFillMode: 'backwards' }}>
            <div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`w-full p-8 border-2 border-dashed rounded-xl transition-all duration-300 ${isDragging ? 'border-indigo-400 bg-indigo-500/10 scale-105' : 'border-gray-600 hover:border-indigo-500'}`}
            >
                <div className="flex flex-col items-center justify-center text-center">
                <UploadIcon className="w-12 h-12 text-gray-500 mb-4" />
                <p className="text-lg font-semibold text-gray-300">Drag & drop your image here</p>
                <p className="text-gray-400 my-2">or</p>
                <label htmlFor="file-upload" className="px-6 py-2 bg-indigo-600 text-white rounded-md cursor-pointer hover:bg-indigo-700 transition-colors">
                    Browse Files
                </label>
                <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>
            </div>
            {error && <p className="mt-4 text-red-400">{error}</p>}
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 text-left">
          <FeatureCard icon={<CpuChipIcon className="w-6 h-6" />} title="AI-Powered Edits" delay="animation-delay-500">
              Describe your desired changes in plain English. From adding objects to changing the entire background, our AI understands your vision.
          </FeatureCard>
          <FeatureCard icon={<PaintBrushIcon className="w-6 h-6" />} title="Generate Images" delay="animation-delay-700">
              Don't have an image? No problem. Create entirely new, breathtaking visuals from a simple text prompt. The only limit is your imagination.
          </FeatureCard>
          <FeatureCard icon={<RocketLaunchIcon className="w-6 h-6" />} title="Simple & Fast" delay="animation-delay-500">
              Our intuitive interface ensures a seamless creative process. Get professional-level results without the complex learning curve.
          </FeatureCard>
      </div>
    </div>
  );
};

export default HomeScreen;
