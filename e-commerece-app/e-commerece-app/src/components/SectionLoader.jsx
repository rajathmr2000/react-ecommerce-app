import React from 'react';

const SectionLoader = () => {
  return (
    <div className="relative inset-0 z-10 flex items-center justify-center bg-transparent bg-opacity-60 items-center w-full">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default SectionLoader;
