import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

const Header: React.FC = () => {
  return (
    <header className="py-6 text-center">
      <div className="inline-block mb-2">
        <div className="flex items-center justify-center gap-3">
          <SparklesIcon className="w-8 h-8 text-indigo-400" />
          <h1 className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            Tách Nền AI
          </h1>
        </div>
        <p className="text-right text-lg font-semibold text-gray-300 -mt-1">by Phạm Hòa</p>
      </div>
      <p className="text-lg text-gray-400">Tải ảnh lên và nhập lệnh để tách đối tượng bạn muốn</p>
    </header>
  );
};

export default Header;