import type { ImageFile } from '../types';

export const applyWatermark = (
  imageFile: ImageFile,
  watermarkText: string
): Promise<ImageFile> => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Could not get canvas context'));
      }

      // Draw the original image
      ctx.drawImage(image, 0, 0);

      // --- Watermark styling ---
      // Responsive font size
      const fontSize = Math.max(14, Math.min(image.width * 0.02, image.height * 0.03));
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';

      // Padding from the edge
      const padding = fontSize * 0.75;

      // Draw the watermark
      ctx.fillText(watermarkText, canvas.width - padding, canvas.height - padding);

      const dataUrl = canvas.toDataURL(imageFile.mimeType);
      const base64 = dataUrl.split(',')[1];
      
      if (base64) {
        resolve({ base64, mimeType: imageFile.mimeType });
      } else {
        reject(new Error('Failed to create watermarked image.'));
      }
    };
    image.onerror = () => {
      reject(new Error('Failed to load image for watermarking.'));
    };
    image.src = `data:${imageFile.mimeType};base64,${imageFile.base64}`;
  });
};
