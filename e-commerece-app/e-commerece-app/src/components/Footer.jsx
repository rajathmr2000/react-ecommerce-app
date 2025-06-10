import React from 'react';
import { useContent } from '../context/ContentContext';

export default function Header() {
  const { footer } = useContent();

  return (
    <footer className="bg-black">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center h-auto sm:h-12 px-4 sm:px-6 py-2 space-y-2 sm:space-y-0">
        
        <p className="text-white text-xs sm:text-sm font-medium uppercase tracking-wider text-center justify-center sm:text-left">
          {footer.title}
        </p>
      </div>
    </footer>
  );
}
