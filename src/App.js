import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsGrid from './components/ProjectsGrid';
import Footer from './components/Footer';

function App() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [total, setTotal] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const toggleDark = () => setDark((d) => !d);
  const handleTotal = useCallback((n) => setTotal(n), []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050508] text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar dark={dark} toggleDark={toggleDark} />
      <Hero total={total} />
      <ProjectsGrid onTotalChange={handleTotal} />
      <Footer />
    </div>
  );
}

export default App;
