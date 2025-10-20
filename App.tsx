import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Editor from './components/Editor';
import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import Footer from './components/Footer';
import type { ImageFile } from './types';

const LOCAL_STORAGE_KEY = 'imagify-session';

const getInitialImageFromSession = (): ImageFile | null => {
  const savedSession = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (savedSession) {
    try {
      const { history } = JSON.parse(savedSession);
      if (Array.isArray(history) && history.length > 0) {
        return history[0]; // The original image from the session
      }
    } catch (e) {
      console.error("Failed to parse saved session", e);
      localStorage.removeItem(LOCAL_STORAGE_KEY); // Clear corrupted data
    }
  }
  return null;
};


const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [image, setImage] = useState<ImageFile | null>(getInitialImageFromSession);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500); // Duration for the splash screen
    return () => clearTimeout(timer);
  }, []);


  const handleImageUpload = (file: ImageFile) => {
    setImage(file);
  };

  const handleReset = () => {
    setImage(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-7xl mx-auto flex-grow flex items-center">
          {!image ? (
            <HomeScreen onImageUpload={handleImageUpload} />
          ) : (
            <Editor initialImage={image} onReset={handleReset} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;