import React from 'react';
import { Moon, Sun, ExternalLink } from 'lucide-react';

const Navbar = ({ dark, toggleDark }) => (
  <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200/60 dark:border-white/10 bg-white/80 dark:bg-[#050508]/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">
          Sohil Nagpal
        </span>
        <span className="text-gray-400 dark:text-gray-600 select-none">/</span>
        <span className="text-cyan-600 dark:text-cyan-400 font-medium text-sm">Projects</span>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://sohilnagpal.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          Portfolio <ExternalLink size={13} />
        </a>
        <button
          onClick={toggleDark}
          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </div>
  </header>
);

export default Navbar;
