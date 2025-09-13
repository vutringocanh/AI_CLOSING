
import React from 'react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
}

export const ResultModal: React.FC<ResultModalProps> = ({ isOpen, onClose, imageUrl }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-opacity"
      onClick={onClose}
    >
      <div 
        className="relative bg-gray-900 rounded-lg p-4 max-w-4xl max-h-[90vh] w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        <div className="w-full h-full flex items-center justify-center">
          <img src={imageUrl} alt="Generated Result" className="max-w-full max-h-[85vh] object-contain rounded-md" />
        </div>
      </div>
    </div>
  );
};
