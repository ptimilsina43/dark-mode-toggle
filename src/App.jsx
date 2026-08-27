import React from 'react';
import DarkModeToggle from './DarkModeToggle';

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 p-6">
      <header className="absolute top-6 right-6">
        <DarkModeToggle />
      </header>

      <div className="max-w-md w-full bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 text-center transition-colors duration-300">
        <h1 className="text-3xl font-bold mb-3">Dark Mode Component</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Click the toggle icon above to switch themes!
        </p>
      </div>
    </div>
  );
}

export default App;