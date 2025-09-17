import React, { useState, useEffect } from 'react';

interface LoadingStateProps {
  originalImage: string | null;
}

const loadingMessages = [
  'Bắt đầu quá trình xử lý...',
  'AI đang phân tích hình ảnh và yêu cầu của bạn...',
  'Xác định đối tượng cần tách...',
  'Tạo lớp mặt nạ chính xác...',
  'Xóa nền...',
  'Hoàn thiện các chi tiết nhỏ...',
  'Sắp xong rồi!',
];

const LoadingState: React.FC<LoadingStateProps> = ({ originalImage }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative p-8 flex flex-col md:flex-row items-center justify-center gap-8 min-h-[400px]">
        {originalImage && (
            <div className="w-full md:w-1/2 flex justify-center">
                <img 
                    src={originalImage} 
                    alt="Original" 
                    className="max-w-full max-h-80 rounded-lg shadow-lg opacity-30" 
                />
            </div>
        )}
        <div className="w-full md:w-1/2 flex flex-col items-center text-center">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
            <h2 className="mt-6 text-2xl font-semibold text-gray-200">Đang xử lý...</h2>
            <p className="mt-2 text-gray-400 transition-opacity duration-500">
                {loadingMessages[messageIndex]}
            </p>
        </div>
    </div>
  );
};

export default LoadingState;