
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { StepCard } from './components/StepCard';
import { ResultModal } from './components/ResultModal';
import { STEPS_DATA } from './constants';
import { editImage } from './services/geminiService';
import type { ImageState, StepKey } from './types';

const App: React.FC = () => {
  const [productImage, setProductImage] = useState<ImageState>({ file: null, preview: null, processed: null });
  const [modelImage, setModelImage] = useState<ImageState>({ file: null, preview: null, processed: null });
  const [tryOnResult, setTryOnResult] = useState<string | null>(null);

  const [loadingStates, setLoadingStates] = useState({
    product: false,
    model: false,
    tryOn: false,
  });

  const [errorStates, setErrorStates] = useState({
    product: '',
    model: '',
    tryOn: '',
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState<string | null>(null);

  const handleImageUpload = (step: StepKey, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const preview = reader.result as string;
      if (step === 'product') {
        setProductImage({ file, preview, processed: null });
        setErrorStates(prev => ({ ...prev, product: '' }));
      } else if (step === 'model') {
        setModelImage({ file, preview, processed: null });
        setErrorStates(prev => ({ ...prev, model: '' }));
      }
    };
    reader.readAsDataURL(file);
  };

  const processStep = useCallback(async (step: StepKey) => {
    setLoadingStates(prev => ({ ...prev, [step]: true }));
    setErrorStates(prev => ({ ...prev, [step]: '' }));

    try {
      let resultImage: string | null = null;
      if (step === 'product' && productImage.file) {
        // FIX: Added mimeType from the file object, as required by the ImageInput type.
        resultImage = await editImage([{ file: productImage.file, mimeType: productImage.file.type }], STEPS_DATA[0].prompt);
        setProductImage(prev => ({ ...prev, processed: resultImage }));
      } else if (step === 'model' && modelImage.file) {
        // FIX: Added mimeType from the file object, as required by the ImageInput type.
        resultImage = await editImage([{ file: modelImage.file, mimeType: modelImage.file.type }], STEPS_DATA[1].prompt);
        setModelImage(prev => ({ ...prev, processed: resultImage }));
      } else if (step === 'tryOn' && productImage.processed && modelImage.processed) {
        resultImage = await editImage(
          [
            { base64: productImage.processed, mimeType: 'image/png' },
            { base64: modelImage.processed, mimeType: 'image/png' },
          ],
          STEPS_DATA[2].prompt
        );
        setTryOnResult(resultImage);
      } else {
        throw new Error('Missing required images for this step.');
      }
    } catch (error) {
      console.error(`Error processing step ${step}:`, error);
      setErrorStates(prev => ({ ...prev, [step]: `Failed to process ${step}. Please try again.` }));
    } finally {
      setLoadingStates(prev => ({ ...prev, [step]: false }));
    }
  }, [productImage, modelImage]);

  const openImageModal = (imageUrl: string) => {
    setModalImage(imageUrl);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {/* Step 1: Product Normalization */}
          <StepCard
            step={STEPS_DATA[0]}
            inputImagePreview={productImage.preview}
            outputImage={productImage.processed}
            onImageUpload={(file) => handleImageUpload('product', file)}
            onProcess={() => processStep('product')}
            isLoading={loadingStates.product}
            isActionable={!!productImage.file && !productImage.processed}
            errorMessage={errorStates.product}
            onViewResult={openImageModal}
          />

          {/* Step 2: Model Normalization */}
          <StepCard
            step={STEPS_DATA[1]}
            inputImagePreview={modelImage.preview}
            outputImage={modelImage.processed}
            onImageUpload={(file) => handleImageUpload('model', file)}
            onProcess={() => processStep('model')}
            isLoading={loadingStates.model}
            isActionable={!!modelImage.file && !modelImage.processed}
            errorMessage={errorStates.model}
            onViewResult={openImageModal}
          />

          {/* Step 3: Virtual Try-On */}
          <StepCard
            step={STEPS_DATA[2]}
            inputImagePreview={productImage.processed}
            secondaryInputImagePreview={modelImage.processed}
            outputImage={tryOnResult}
            onProcess={() => processStep('tryOn')}
            isLoading={loadingStates.tryOn}
            isActionable={!!productImage.processed && !!modelImage.processed && !tryOnResult}
            errorMessage={errorStates.tryOn}
            onViewResult={openImageModal}
          />
        </div>
      </main>
      {isModalOpen && modalImage && (
        <ResultModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          imageUrl={modalImage}
        />
      )}
    </div>
  );
};

export default App;
