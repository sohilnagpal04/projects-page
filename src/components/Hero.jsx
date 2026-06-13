import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Hero = ({ total }) => {
  const [ref, visible] = useScrollReveal(0.1);

  return (
    <section className="pt-32 pb-16 relative overflow-hidden dot-grid">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-200/20 dark:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-200/20 dark:bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal ${visible ? 'visible' : ''}`}
      >
        <p className="text-cyan-600 dark:text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4">
          Portfolio
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-5 leading-tight">
          All <span className="gradient-text">Projects</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl leading-relaxed">
          A collection of my work across embedded systems, IoT platforms, robotics, and full-stack development.
        </p>
        <div className="mt-6 flex items-center gap-2">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">{total}</span>
          <span className="text-gray-400 dark:text-gray-500 text-sm">projects</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
