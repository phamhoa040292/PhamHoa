import React, { useState, useCallback } from 'react';
import { AppState } from './types';
import { removeBackground, upscaleImage } from './services/geminiService';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import LoadingState from './components/LoadingState';
import ResultView from './components/ResultView';
import PromptView from './components/PromptView';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.READY);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isUpscaled, setIsUpscaled] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (file: File) => {
    setError(null);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const imageDataUrl = reader.result as string;
      setOriginalImage(imageDataUrl);
      setAppState(AppState.IMAGE_UPLOADED);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleProcessRequest = useCallback(async (prompt: string, color: string) => {
    if (!originalImage) return;
    
    setAppState(AppState.PROCESSING);
    setError(null);

    try {
      const result = await removeBackground(originalImage, prompt, color);
      setProcessedImage(result);
      setIsUpscaled(false);
      setAppState(AppState.DONE);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setAppState(AppState.ERROR);
    }
  }, [originalImage]);

  const handleUpscale = useCallback(async () => {
    if (!processedImage) return;

    setAppState(AppState.UPSCALING);
    setError(null);
    try {
      const result = await upscaleImage(processedImage);
      setProcessedImage(result);
      setIsUpscaled(true);
      setAppState(AppState.DONE);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setAppState(AppState.ERROR);
    }
  }, [processedImage]);

  const handleRedo = useCallback(() => {
    setAppState(AppState.IMAGE_UPLOADED);
    setProcessedImage(null);
    setIsUpscaled(false);
    setError(null);
  }, []);

  const handleReset = useCallback(() => {
    setAppState(AppState.READY);
    setOriginalImage(null);
    setProcessedImage(null);
    setIsUpscaled(false);
    setError(null);
  }, []);

  const renderContent = () => {
    switch (appState) {
      case AppState.READY:
        return <ImageUploader onImageUpload={handleImageUpload} />;
      case AppState.IMAGE_UPLOADED:
        return <PromptView originalImage={originalImage} onSubmit={handleProcessRequest} onReset={handleReset} />;
      case AppState.PROCESSING:
        return <LoadingState originalImage={originalImage} />;
      case AppState.DONE:
      case AppState.UPSCALING:
        return (
          <ResultView 
            originalImage={originalImage} 
            processedImage={processedImage} 
            onReset={handleReset}
            onRedo={handleRedo}
            onUpscale={handleUpscale}
            isUpscaled={isUpscaled}
            isUpscaling={appState === AppState.UPSCALING}
          />
        );
      case AppState.ERROR:
        return (
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold text-red-500 mb-4">Lỗi xử lý ảnh</h2>
            <p className="text-gray-400 mb-6">{error}</p>
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-300"
            >
              Thử lại
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center font-sans p-4 bg-gray-900">
      <Header />
      <main className="w-full max-w-4xl flex-grow flex items-center justify-center">
        <div className="w-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Tách Nền AI by Phạm Hòa</p>
      </footer>
    </div>
  );
};

export default App;