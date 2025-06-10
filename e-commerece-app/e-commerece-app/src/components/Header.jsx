import React from 'react';
import { useContent } from '../context/ContentContext';

export default function Header() {
  const { header } = useContent();

  return (
    <header className="bg-black">
      <div className="container mx-auto flex flex-col sm:flex-row items-center sm:justify-between lg:justify-center h-auto sm:h-12 px-4 sm:px-6 py-2 space-y-2 sm:space-y-0">
        
        <p className="text-white text-xs sm:text-sm font-medium uppercase tracking-wider text-center justify-center sm:text-left">
          {header.title}
        </p>

        <a
          href="#"
          className="text-white text-xs sm:text-sm font-medium hover:underline lg:absolute lg:right-4 px-10"
        >
          {header.supportButton}
        </a>
      </div>
    </header>
  );
}
