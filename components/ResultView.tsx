import React from 'react';
import DownloadIcon from './icons/DownloadIcon';
import UpscaleIcon from './icons/UpscaleIcon';
import RedoIcon from './icons/RedoIcon';

interface ResultViewProps {
  originalImage: string | null;
  processedImage: string | null;
  onReset: () => void;
  onRedo: () => void;
  onUpscale: () => void;
  isUpscaled: boolean;
  isUpscaling: boolean;
}

const ResultView: React.FC<ResultViewProps> = ({ 
  originalImage, 
  processedImage, 
  onReset, 
  onRedo,
  onUpscale,
  isUpscaled,
  isUpscaling 
}) => {
  
  const handleDownload = () => {
    if (!processedImage) return;
    const link = document.createElement('a');
    link.href = processedImage;
    const fileName = isUpscaled ? 'background-removed-upscaled.png' : 'background-removed.png';
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const ImageBox: React.FC<{ src: string | null; label: string; isResult?: boolean; isLoading?: boolean }> = ({ src, label, isResult = false, isLoading = false }) => (
    <div className="flex flex-col items-center w-full">
      <h3 className="text-lg font-semibold text-gray-400 mb-3">{label}</h3>
      <div className={`relative w-full aspect-square rounded-lg flex items-center justify-center overflow-hidden ${isResult ? 'bg-[url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAACRJREFUOE9jZGBgEGHAD97/B4Mhg0EYB2I4g0YdCMZgAAYGAB/pAgD8XoI/AAAAAElFTSuQmCC)] bg-repeat' : 'bg-gray-700'}`}>
        {src ? (
          <img src={src} alt={label} className={`max-w-full max-h-full object-contain transition-opacity duration-300 ${isLoading ? 'opacity-30' : ''}`} />
        ) : (
          <div className="text-gray-500">Image not available</div>
        )}
        {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/50 backdrop-blur-sm">
                <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
                <p className="mt-4 text-white font-semibold">Đang upscale...</p>
            </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <ImageBox src={originalImage} label="Ảnh Gốc" />
        <ImageBox src={processedImage} label={isUpscaled ? "Đã Upscale" : "Đã Tách Nền"} isResult={true} isLoading={isUpscaling} />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={handleDownload}
          disabled={!processedImage || isUpscaling}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          <DownloadIcon className="w-5 h-5" />
          Tải xuống
        </button>
        <button
          onClick={onUpscale}
          disabled={isUpscaled || isUpscaling}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          <UpscaleIcon className="w-5 h-5" />
          {isUpscaled ? 'Đã Upscale' : 'Upscale ảnh'}
        </button>
         <button
          onClick={onRedo}
          disabled={isUpscaling}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors duration-300 disabled:opacity-50"
        >
          <RedoIcon className="w-5 h-5" />
          Làm lại
        </button>
        <button
          onClick={onReset}
          disabled={isUpscaling}
          className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors duration-300 disabled:opacity-50"
        >
          Tải ảnh mới
        </button>
      </div>
    </div>
  );
};

export default ResultView;