
import React from 'react';
import type { StepDefinition } from '../types';
import { ImageUploader } from './ImageUploader';
import { LoadingSpinner } from './LoadingSpinner';

interface StepCardProps {
  step: StepDefinition;
  inputImagePreview?: string | null;
  secondaryInputImagePreview?: string | null;
  outputImage: string | null;
  onImageUpload?: (file: File) => void;
  onProcess: () => void;
  isLoading: boolean;
  isActionable: boolean;
  errorMessage: string;
  onViewResult: (imageUrl: string) => void;
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  inputImagePreview,
  secondaryInputImagePreview,
  outputImage,
  onImageUpload,
  onProcess,
  isLoading,
  isActionable,
  errorMessage,
  onViewResult,
}) => {
  const isTryOnStep = !onImageUpload;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl shadow-lg p-6 flex flex-col h-full transition-all duration-300 hover:border-purple-500/50 hover:shadow-purple-500/10">
      <div className="flex-grow flex flex-col">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-100">{step.step}</h2>
          <p className="text-gray-400 text-sm mt-1">{step.input}</p>
        </div>
        
        <div className="relative flex-grow bg-gray-900/50 rounded-lg flex items-center justify-center min-h-[300px]">
          {isLoading && <LoadingSpinner />}
          {!isLoading && outputImage && (
            <div className="w-full h-full group">
              <img src={outputImage} alt="Generated Result" className="object-contain w-full h-full rounded-lg" />
              <div 
                className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={() => onViewResult(outputImage)}
              >
                <p className="text-white font-bold">View Larger</p>
              </div>
            </div>
          )}
          {!isLoading && !outputImage && (
            isTryOnStep ? (
              <div className="flex flex-col items-center justify-center space-y-4 p-4 text-center">
                <div className="flex gap-2">
                    <div className={`w-24 h-24 rounded-md flex items-center justify-center ${inputImagePreview ? 'bg-transparent' : 'bg-gray-700'}`}>
                        {inputImagePreview ? <img src={inputImagePreview} className="object-contain max-w-full max-h-full rounded-md" alt="Product Preview"/> : <span className="text-xs text-gray-400">Product</span>}
                    </div>
                    <div className="flex items-center text-2xl text-gray-500">+</div>
                    <div className={`w-24 h-24 rounded-md flex items-center justify-center ${secondaryInputImagePreview ? 'bg-transparent' : 'bg-gray-700'}`}>
                        {secondaryInputImagePreview ? <img src={secondaryInputImagePreview} className="object-contain max-w-full max-h-full rounded-md" alt="Model Preview"/> : <span className="text-xs text-gray-400">Model</span>}
                    </div>
                </div>
                <p className="text-gray-400 text-sm">Requires normalized images from previous steps.</p>
              </div>
            ) : (
              <ImageUploader 
                onImageUpload={onImageUpload!} 
                imagePreview={inputImagePreview} 
                title={step.input}
              />
            )
          )}
        </div>
        
        {errorMessage && <p className="text-red-400 text-sm mt-2 text-center">{errorMessage}</p>}
      </div>
      
      <div className="mt-6">
        <button
          onClick={onProcess}
          disabled={!isActionable || isLoading}
          className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : outputImage ? 'Generated' : 'Generate'}
        </button>
      </div>
    </div>
  );
};
