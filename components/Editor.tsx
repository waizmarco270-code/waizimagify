
import React, { useState, useEffect } from 'react';
import type { ImageFile } from '../types';
import ControlPanel from './ControlPanel';
import Spinner from './Spinner';

interface EditorProps {
  initialImage: ImageFile;
  onReset: () => void;
}

const ImageDisplay: React.FC<{ image: ImageFile; isLoading: boolean }> = ({ image, isLoading }) => (
    <div className="relative w-full h-full bg-gray-900/50 rounded-lg overflow-hidden flex items-center justify-center">
        <img
            src={`data:${image.mimeType};base64,${image.base64}`}
            alt="User content"
            className={`max-w-full max-h-full object-contain transition-opacity duration-300 ${isLoading ? 'opacity-30' : 'opacity-100'}`}
        />
        {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <Spinner />
            </div>
        )}
    </div>
);

const LOCAL_STORAGE_KEY = 'imagify-session';

const Editor: React.FC<EditorProps> = ({ initialImage, onReset }) => {
  const [history, setHistory] = useState<ImageFile[]>(() => {
    const savedSessionJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedSessionJSON) {
        try {
            const savedSession = JSON.parse(savedSessionJSON);
            const savedHistory = savedSession.history as ImageFile[];
            // Check if we're resuming the same session by comparing the original images.
            if (savedHistory && savedHistory.length > 0 && savedHistory[0].base64 === initialImage.base64) {
                return savedHistory;
            }
        } catch (e) {
            console.error('Error loading saved history', e);
            localStorage.removeItem(LOCAL_STORAGE_KEY); // Clear corrupted data
        }
    }
    return [initialImage]; // Start a new session
  });
  
  const [historyIndex, setHistoryIndex] = useState<number>(() => {
    const savedSessionJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedSessionJSON) {
        try {
            const savedSession = JSON.parse(savedSessionJSON);
            const savedHistory = savedSession.history as ImageFile[];
            // Same check as above
            if (savedHistory && savedHistory.length > 0 && savedHistory[0].base64 === initialImage.base64) {
                // Ensure index is within bounds of the loaded history
                const savedIndex = savedSession.historyIndex as number;
                return Math.min(Math.max(0, savedIndex), savedHistory.length - 1);
            }
        } catch (e) {
             // Error is logged by history initializer, no need to log again.
        }
    }
    return 0; // Start new session at index 0
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Save session to localStorage on every change
  useEffect(() => {
    try {
        const sessionToSave = {
            history,
            historyIndex
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sessionToSave));
    } catch (e) {
        console.error('Error saving session to localStorage', e);
        setError("Could not save your session. Your browser's storage might be full.");
    }
  }, [history, historyIndex]);

  const currentImage = history[historyIndex];

  const handleImageUpdate = (newImage: ImageFile) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newImage);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setError(null);
  };
  
  const handleRevert = () => {
    setHistory([initialImage]);
    setHistoryIndex(0);
    setError(null);
  }

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
    }
  };
  
  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
    }
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full max-h-[80vh]">
      <div className="lg:col-span-2 min-h-[400px] lg:min-h-0 h-full">
         <ImageDisplay image={currentImage} isLoading={isLoading} />
      </div>
      <div className="lg:col-span-1 bg-gray-800 rounded-lg p-4 shadow-lg overflow-y-auto">
        {/* FIX: Removed the 'originalImage' prop as it is not defined in ControlPanelProps. */}
        <ControlPanel
          currentImage={currentImage}
          onImageUpdate={handleImageUpdate}
          onResetEditor={onReset}
          onRevertChanges={handleRevert}
          setLoading={setIsLoading}
          setError={setError}
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={canUndo}
          canRedo={canRedo}
        />
        {error && <div className="mt-4 p-3 bg-red-900/50 text-red-300 rounded-md text-sm">{error}</div>}
      </div>
    </div>
  );
};

export default Editor;