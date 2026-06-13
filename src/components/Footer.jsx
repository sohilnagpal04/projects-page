import React from 'react';
import { Github } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-gray-200/60 dark:border-white/10 py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400 dark:text-gray-500">
      <span>© {new Date().getFullYear()} Sohil Nagpal</span>
      <a
        href="https://github.com/sohilnagpal04"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 hover:text-cyan-500 transition-colors"
      >
        <Github size={16} /> sohilnagpal04
      </a>
    </div>
  </footer>
);

export default Footer;
