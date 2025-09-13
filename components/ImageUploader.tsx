
import React, { useCallback } from 'react';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imagePreview: string | null;
  title: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, imagePreview, title }) => {
  const onDrop = useCallback(<T,>(acceptedFiles: T[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0] as File;
      onImageUpload(file);
    }
  }, [onImageUpload]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onImageUpload(event.target.files[0]);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      onImageUpload(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  };

  return (
    <div className="w-full h-full p-4">
      <input
        type="file"
        id={`file-upload-${title.replace(/\s+/g, '-')}`}
        className="hidden"
        onChange={handleFileChange}
        accept="image/png, image/jpeg"
      />
      <label
        htmlFor={`file-upload-${title.replace(/\s+/g, '-')}`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-purple-500 transition-colors"
      >
        {imagePreview ? (
          <img src={imagePreview} alt="Preview" className="object-contain max-h-full max-w-full p-2 rounded-lg" />
        ) : (
          <div className="text-center">
            <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-sm text-gray-400">{title}</p>
            <p className="text-xs text-gray-500">Click or drag & drop</p>
          </div>
        )}
      </label>
    </div>
  );
};
