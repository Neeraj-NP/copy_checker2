
import React, { useState, useCallback, useRef } from 'react';

interface UploadViewProps {
  onEvaluate: (studentSheetFile: File, answerKey: string, rubric: string) => void;
  error: string | null;
}

const UploadView: React.FC<UploadViewProps> = ({ onEvaluate, error }) => {
  const [studentSheet, setStudentSheet] = useState<File | null>(null);
  const [answerKey, setAnswerKey] = useState('');
  const [rubric, setRubric] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setStudentSheet(e.target.files[0]);
      setFormError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentSheet) {
      setFormError('Please upload a student answer sheet.');
      return;
    }
    if (!answerKey.trim()) {
      setFormError('Please provide the official answer key.');
      return;
    }
    if (!rubric.trim()) {
      setFormError('Please provide the marking scheme or rubric.');
      return;
    }
    setFormError(null);
    onEvaluate(studentSheet, answerKey, rubric);
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-800/50 rounded-2xl shadow-lg p-8 backdrop-blur-sm border border-slate-700">
      <h2 className="text-2xl font-bold text-center text-cyan-300 mb-6">Start New Evaluation</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Student Answer Sheet Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">1. Upload Student's Answer Sheet (Image)</label>
          <div
            className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-600 border-dashed rounded-md cursor-pointer hover:border-cyan-400 transition-colors"
            onClick={handleFileClick}
          >
            <div className="space-y-1 text-center">
              <svg className="mx-auto h-12 w-12 text-slate-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex text-sm text-slate-400">
                <p className="pl-1">{studentSheet ? studentSheet.name : 'Click to upload or drag and drop'}</p>
              </div>
              <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
            </div>
            <input
              id="file-upload"
              name="file-upload"
              type="file"
              className="sr-only"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/png, image/jpeg"
            />
          </div>
        </div>

        {/* Answer Key Input */}
        <div>
          <label htmlFor="answer-key" className="block text-sm font-medium text-slate-300">2. Official Answer Key</label>
          <textarea
            id="answer-key"
            rows={4}
            className="mt-1 block w-full rounded-md bg-slate-900/80 border-slate-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-slate-100 p-3"
            placeholder="Enter the correct answer(s) here..."
            value={answerKey}
            onChange={(e) => setAnswerKey(e.target.value)}
          />
        </div>

        {/* Rubric Input */}
        <div>
          <label htmlFor="rubric" className="block text-sm font-medium text-slate-300">3. Marking Scheme / Rubric</label>
          <textarea
            id="rubric"
            rows={3}
            className="mt-1 block w-full rounded-md bg-slate-900/80 border-slate-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-slate-100 p-3"
            placeholder="e.g., '10 points total. 5 for definition, 3 for example, 2 for conclusion.'"
            value={rubric}
            onChange={(e) => setRubric(e.target.value)}
          />
        </div>

        {/* Error Display */}
        {(formError || error) && (
          <div className="rounded-md bg-red-900/50 p-4 border border-red-700">
            <p className="text-sm text-red-300">{formError || error}</p>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all transform hover:scale-105"
          >
            Evaluate with AI
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadView;
