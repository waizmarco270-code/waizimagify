
import React, { useState, useCallback } from 'react';
import { fileToImageFile } from '../utils/fileUtils';
import type { ImageFile } from '../types';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (file: ImageFile) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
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
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center p-8 bg-gray-800 rounded-2xl shadow-2xl">
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`w-full p-10 border-4 border-dashed rounded-xl transition-colors duration-300 ${isDragging ? 'border-indigo-400 bg-gray-700' : 'border-gray-600 hover:border-indigo-500'}`}
      >
        <div className="flex flex-col items-center justify-center text-center">
          <UploadIcon className="w-16 h-16 text-gray-500 mb-4" />
          <p className="text-xl font-semibold text-gray-300">Drag & drop your image here</p>
          <p className="text-gray-400 mt-2">or</p>
          <label htmlFor="file-upload" className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-md cursor-pointer hover:bg-indigo-700 transition-colors">
            Browse Files
          </label>
          <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>
      </div>
      {error && <p className="mt-4 text-red-400">{error}</p>}
    </div>
  );
};

export default ImageUploader;
