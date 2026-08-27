import React, { useState, useEffect } from 'react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-3 rounded-full bg-gray-200 dark:bg-slate-700 text-slate-800 dark:text-amber-300 transition-colors duration-300 shadow-md focus:outline-none cursor-pointer"
      aria-label="Toggle Dark Mode"
    >
      {isDark ? '🌙 Dark Mode' : '🌞 Light Mode'}
    </button>
  );
}