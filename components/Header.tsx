
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-7xl text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
        Copy Checker AI
      </h1>
      <p className="mt-2 text-lg text-slate-400">
        Your AI-Powered Assistant for Fair and Fast Answer Sheet Evaluation
      </p>
    </header>
  );
};

export default Header;
