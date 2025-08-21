
import React, { useState, useCallback } from 'react';
import { AppState, EvaluationResult } from './types';
import UploadView from './components/UploadView';
import EvaluatingView from './components/EvaluatingView';
import ReviewView from './components/ReviewView';
import Header from './components/Header';
import { evaluateAnswerSheet } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [studentSheetImage, setStudentSheetImage] = useState<string | null>(null);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleEvaluation = useCallback(async (studentSheetFile: File, answerKey: string, rubric: string) => {
    setError(null);
    setAppState(AppState.EVALUATING);
    
    try {
      const studentSheetBase64 = await fileToBase64(studentSheetFile);
      setStudentSheetImage(studentSheetBase64);
      
      const result = await evaluateAnswerSheet(studentSheetBase64, answerKey, rubric);
      setEvaluationResult(result);
      setAppState(AppState.REVIEW);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during evaluation.');
      setAppState(AppState.UPLOAD);
    }
  }, []);

  const handleReset = useCallback(() => {
    setAppState(AppState.UPLOAD);
    setStudentSheetImage(null);
    setEvaluationResult(null);
    setError(null);
  }, []);

  const renderContent = () => {
    switch (appState) {
      case AppState.UPLOAD:
        return <UploadView onEvaluate={handleEvaluation} error={error} />;
      case AppState.EVALUATING:
        return <EvaluatingView />;
      case AppState.REVIEW:
        if (evaluationResult && studentSheetImage) {
          return <ReviewView result={evaluationResult} studentSheet={studentSheetImage} onReset={handleReset} />;
        }
        // Fallback if state is inconsistent
        handleReset();
        return null;
      default:
        return <UploadView onEvaluate={handleEvaluation} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-7xl mt-8">
        {renderContent()}
      </main>
      <footer className="w-full max-w-7xl text-center text-slate-500 py-6 mt-auto">
        <p>&copy; 2024 Copy Checker. Built with AI for modern educators.</p>
      </footer>
    </div>
  );
};

export default App;
