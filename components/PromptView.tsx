import React, { useState } from 'react';

interface PromptViewProps {
  originalImage: string | null;
  onSubmit: (prompt: string, color: string) => void;
  onReset: () => void;
}

const PRESET_COLORS = [
  { label: 'Trong suốt', value: 'transparent' },
  { label: 'Trắng', value: '#FFFFFF' },
  { label: 'Đen', value: '#000000' },
  { label: 'Xanh', value: '#3B82F6' },
  { label: 'Đỏ', value: '#EF4444' },
];

const PromptView: React.FC<PromptViewProps> = ({ originalImage, onSubmit, onReset }) => {
  const [prompt, setPrompt] = useState('');
  const [selectedColor, setSelectedColor] = useState('transparent');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt.trim(), selectedColor);
    }
  };

  const isPresetSelected = PRESET_COLORS.some(c => c.value === selectedColor);

  return (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col items-center">
            <h3 className="text-lg font-semibold text-gray-400 mb-3">Ảnh Gốc</h3>
            <div className="w-full aspect-square rounded-lg flex items-center justify-center overflow-hidden bg-gray-700">
                {originalImage ? (
                <img src={originalImage} alt="Uploaded preview" className="max-w-full max-h-full object-contain" />
                ) : (
                <div className="text-gray-500">Không có ảnh</div>
                )}
            </div>
        </div>
        <div className="flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="flex flex-col h-full">
            <div>
              <h2 className="text-2xl font-bold text-gray-200 mb-2">Bạn muốn tách đối tượng nào?</h2>
              <p className="text-gray-400 mb-4">
                Mô tả đối tượng cần giữ lại. Ví dụ: "người đàn ông đang cầm ô".
              </p>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Nhập mô tả của bạn ở đây..."
                className="w-full p-3 bg-gray-900 border-2 border-gray-600 rounded-lg text-gray-200 focus:border-indigo-500 focus:ring focus:ring-indigo-500 focus:ring-opacity-50 transition duration-300"
                rows={3}
                aria-label="Đối tượng cần tách"
              />
            </div>

            <div className="mt-4">
              <label className="block text-gray-200 mb-3 font-semibold">Chọn màu nền</label>
              <div className="flex flex-wrap items-center gap-3">
                {PRESET_COLORS.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-10 h-10 rounded-full border-2 transition-transform duration-200 ${selectedColor === color.value ? 'border-indigo-400 scale-110' : 'border-gray-600'}`}
                    style={{ backgroundColor: color.value === 'transparent' ? undefined : color.value }}
                    aria-label={color.label}
                    title={color.label}
                  >
                    {color.value === 'transparent' && (
                      <div className="w-full h-full rounded-full bg-[url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAACRJREFUOE9jZGBgEGHAD97/B4Mhg0EYB2I4g0YdCMZgAAYGAB/pAgD8XoI/AAAAAElFTSuQmCC)] bg-repeat" />
                    )}
                  </button>
                ))}
                <div 
                  className="relative w-10 h-10 rounded-full border-2 overflow-hidden transition-colors duration-200"
                  style={{ borderColor: isPresetSelected ? '#4b5563' : selectedColor }}
                >
                  <input
                    type="color"
                    value={isPresetSelected ? '#1f2937' : selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer"
                    aria-label="Chọn màu tùy chỉnh"
                    title="Chọn màu tùy chỉnh"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto pt-6">
               <button
                type="submit"
                disabled={!prompt.trim()}
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                Tách Nền
              </button>
               <button
                type="button"
                onClick={onReset}
                className="w-full sm:w-auto px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors duration-300"
              >
                Chọn ảnh khác
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PromptView;