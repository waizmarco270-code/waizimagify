import React, { useState } from 'react';
import type { ImageFile, EditOperation } from '../types';
import { ActiveTab } from '../types';
import { editImage, generateImage } from '../services/geminiService';
import { applyWatermark } from '../utils/imageUtils';
import {
  DownloadIcon,
  RedoIcon,
  RotateCcwIcon,
  Trash2Icon,
  UndoIcon,
  Wand2Icon,
  SlidersHorizontalIcon,
  SparklesIcon,
  ShieldOffIcon,
} from './icons';

interface ControlPanelProps {
  currentImage: ImageFile;
  onImageUpdate: (newImage: ImageFile) => void;
  onResetEditor: () => void;
  onRevertChanges: () => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const editOperations: EditOperation[] = [
  { name: 'Enhance', prompt: 'Enhance the image with better lighting and color balance.', icon: SparklesIcon },
  { name: 'Vintage', prompt: 'Apply a vintage, retro, or old-fashioned look to the image.' },
  { name: 'B&W', prompt: 'Convert the image to black and white.' },
  { name: 'Remove BG', prompt: 'Remove the background of the image, leaving only the main subject.' },
  { name: 'Add Llama', prompt: 'Add a llama to the image.'},
  { name: 'Magical', prompt: 'Make this image look magical and fantastical.', icon: Wand2Icon },
];

const IconButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  tooltip: string;
}> = ({ onClick, disabled, children, tooltip }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="relative group p-2 rounded-md bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
  >
    {children}
    <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
      {tooltip}
    </span>
  </button>
);

const TabButton: React.FC<{
  label: ActiveTab;
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}> = ({ label, isActive, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
    }`}
  >
    {icon}
    {label}
  </button>
);


const ControlPanel: React.FC<ControlPanelProps> = ({
  currentImage,
  onImageUpdate,
  onResetEditor,
  onRevertChanges,
  setLoading,
  setError,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.Edit);
  const [prompt, setPrompt] = useState('');
  const [generatePrompt, setGeneratePrompt] = useState('');
  const [isWatermarkEnabled, setIsWatermarkEnabled] = useState(() => {
    const saved = localStorage.getItem('imagify-watermark-enabled');
    return saved !== 'false'; // Default to true
  });

  const handleApplyPrompt = async (editPrompt: string) => {
    if (!editPrompt.trim()) {
      setError("Please enter a prompt.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const newImage = await editImage(currentImage, editPrompt);
      onImageUpdate(newImage);
      setPrompt('');
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!generatePrompt.trim()) {
      setError("Please enter a prompt to generate an image.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const newImage = await generateImage(generatePrompt);
      if (isWatermarkEnabled) {
        const watermarkedImage = await applyWatermark(newImage, "EmityGate");
        onImageUpdate(watermarkedImage);
      } else {
        onImageUpdate(newImage);
      }
      setGeneratePrompt('');
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleWatermarkToggle = () => {
    if (isWatermarkEnabled) {
      const password = window.prompt("To disable the watermark, please enter the password:");
      if (password === "waizremove") {
        setIsWatermarkEnabled(false);
        localStorage.setItem('imagify-watermark-enabled', 'false');
      } else if (password !== null) { // User didn't click cancel
        window.alert("Incorrect password.");
      }
    } else {
      setIsWatermarkEnabled(true);
      localStorage.setItem('imagify-watermark-enabled', 'true');
    }
  };
  
  const handleDownloadImage = () => {
    const link = document.createElement('a');
    link.href = `data:${currentImage.mimeType};base64,${currentImage.base64}`;
    const fileExtension = currentImage.mimeType.split('/')[1] || 'png';
    link.download = `imagify-image.${fileExtension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-full text-gray-200">
      <div className="flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Controls</h2>
          <div className="flex items-center gap-2">
            <IconButton onClick={onUndo} disabled={!canUndo} tooltip="Undo">
              <UndoIcon className="w-5 h-5" />
            </IconButton>
            <IconButton onClick={onRedo} disabled={!canRedo} tooltip="Redo">
              <RedoIcon className="w-5 h-5" />
            </IconButton>
            <IconButton onClick={onRevertChanges} disabled={!canUndo} tooltip="Revert All">
              <RotateCcwIcon className="w-5 h-5" />
            </IconButton>
            <IconButton onClick={onResetEditor} tooltip="New Image">
              <Trash2Icon className="w-5 h-5" />
            </IconButton>
          </div>
        </div>
        
        <div className="flex gap-2 p-1 bg-gray-900/50 rounded-lg">
            <TabButton label={ActiveTab.Edit} isActive={activeTab === ActiveTab.Edit} onClick={() => setActiveTab(ActiveTab.Edit)} icon={<SlidersHorizontalIcon className="w-4 h-4" />}/>
            <TabButton label={ActiveTab.Templates} isActive={activeTab === ActiveTab.Templates} onClick={() => setActiveTab(ActiveTab.Templates)} icon={<Wand2Icon className="w-4 h-4" />}/>
            <TabButton label={ActiveTab.Generate} isActive={activeTab === ActiveTab.Generate} onClick={() => setActiveTab(ActiveTab.Generate)} icon={<SparklesIcon className="w-4 h-4" />}/>
        </div>
      </div>

      <div className="flex-grow mt-4 overflow-y-auto pr-1">
        {activeTab === ActiveTab.Edit && (
          <div className="space-y-4">
            <h3 className="font-semibold">Custom Edit</h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'add a hat on the cat' or 'make the background a starry night'"
              className="w-full h-24 p-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
            <button
              onClick={() => handleApplyPrompt(prompt)}
              className="w-full py-2 px-4 bg-indigo-600 rounded-md hover:bg-indigo-700 font-semibold transition-colors disabled:bg-indigo-800 disabled:cursor-not-allowed"
            >
              Apply Edit
            </button>
          </div>
        )}

        {activeTab === ActiveTab.Templates && (
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Edits</h3>
            <div className="grid grid-cols-2 gap-2">
              {editOperations.map((op) => (
                <button
                  key={op.name}
                  onClick={() => handleApplyPrompt(op.prompt)}
                  className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-700 rounded-md hover:bg-gray-600 transition-colors text-center"
                >
                  {op.icon && <op.icon className="w-6 h-6" />}
                  <span className="text-sm">{op.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === ActiveTab.Generate && (
          <div className="space-y-4">
             <h3 className="font-semibold">Generate New Image</h3>
            <p className="text-sm text-gray-400">This will replace your current image. The history will be cleared.</p>
            <textarea
              value={generatePrompt}
              onChange={(e) => setGeneratePrompt(e.target.value)}
              placeholder="e.g., 'a photorealistic image of an astronaut riding a horse on Mars'"
              className="w-full h-24 p-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
             <div className="flex items-center justify-between p-2 bg-gray-900/50 rounded-md">
              <label htmlFor="watermark-toggle" className="text-sm text-gray-300 flex items-center gap-2 cursor-pointer">
                <ShieldOffIcon className="w-5 h-5" />
                <span>Add "EmityGate" Watermark</span>
              </label>
              <button
                role="switch"
                aria-checked={isWatermarkEnabled}
                id="watermark-toggle"
                onClick={handleWatermarkToggle}
                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                  isWatermarkEnabled ? 'bg-indigo-600' : 'bg-gray-600'
                }`}
              >
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                  isWatermarkEnabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            <button
              onClick={handleGenerateImage}
              className="w-full py-2 px-4 bg-green-600 rounded-md hover:bg-green-700 font-semibold transition-colors disabled:bg-green-800 disabled:cursor-not-allowed"
            >
              Generate
            </button>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 mt-4">
        <button
          onClick={handleDownloadImage}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-gray-600 rounded-md hover:bg-gray-500 font-semibold transition-colors"
        >
          <DownloadIcon className="w-5 h-5" />
          Download Image
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;