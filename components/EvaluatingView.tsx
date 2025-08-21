
import React, { useState, useEffect } from 'react';

const messages = [
  "Performing Optical Character Recognition (OCR)...",
  "Segmenting answers by question...",
  "Generating model answer permutations...",
  "Comparing student response with embeddings...",
  "Checking for factual errors and logical gaps...",
  "Compiling feedback and suggestions...",
  "Finalizing the evaluation report...",
];

const EvaluatingView: React.FC = () => {
  const [currentMessage, setCurrentMessage] = useState(messages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center p-8 bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700">
      <div className="w-16 h-16 border-4 border-cyan-400 border-dashed rounded-full animate-spin"></div>
      <h2 className="text-2xl font-bold text-slate-100 mt-6">AI Evaluation in Progress</h2>
      <p className="text-slate-400 mt-2">Please wait while our AI analyzes the answer sheet. This may take a moment.</p>
      <div className="mt-6 w-full bg-slate-900/70 rounded-lg p-4">
        <p className="text-sm text-cyan-300 transition-opacity duration-500">{currentMessage}</p>
      </div>
    </div>
  );
};

export default EvaluatingView;
