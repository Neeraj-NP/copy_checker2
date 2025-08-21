
import React, { useState } from 'react';
import type { EvaluationResult, FeedbackItem } from '../types';

interface ReviewViewProps {
  result: EvaluationResult;
  studentSheet: string;
  onReset: () => void;
}

const tagColorMap: { [key: string]: string } = {
  'Missing Point': 'bg-yellow-900/50 text-yellow-300 border-yellow-700',
  'Factual Error': 'bg-red-900/50 text-red-300 border-red-700',
  'Logical Gap': 'bg-orange-900/50 text-orange-300 border-orange-700',
  'Grammar': 'bg-blue-900/50 text-blue-300 border-blue-700',
};

const FeedbackItemCard: React.FC<{ item: FeedbackItem }> = ({ item }) => {
  const colorClasses = tagColorMap[item.type] || 'bg-slate-700 text-slate-300 border-slate-600';
  return (
    <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold mr-2 border ${colorClasses}`}>
        {item.type}
      </span>
      <p className="mt-2 text-sm text-slate-300">{item.description}</p>
    </div>
  );
};

const EditableField: React.FC<{ label: string, value: string | number, onSave: (newValue: string) => void, isTextarea?: boolean }> = ({ label, value, onSave, isTextarea = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(String(value));

  const handleSave = () => {
    onSave(currentValue);
    setIsEditing(false);
  };

  return (
    <div>
        <div className="flex justify-between items-center mb-1">
            <h4 className="text-md font-semibold text-cyan-300">{label}</h4>
            {!isEditing && (
                <button onClick={() => setIsEditing(true)} className="text-xs text-slate-400 hover:text-white transition-colors">Edit</button>
            )}
        </div>
        {isEditing ? (
            <div className="flex flex-col gap-2">
                {isTextarea ? (
                    <textarea value={currentValue} onChange={(e) => setCurrentValue(e.target.value)} rows={5} className="w-full rounded-md bg-slate-900/80 border-slate-700 text-slate-100 p-2 text-sm" />
                ) : (
                    <input type="text" value={currentValue} onChange={(e) => setCurrentValue(e.target.value)} className="w-full rounded-md bg-slate-900/80 border-slate-700 text-slate-100 p-2 text-sm" />
                )}
                <div className="flex gap-2">
                    <button onClick={handleSave} className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white py-1 px-3 rounded-md">Save</button>
                    <button onClick={() => setIsEditing(false)} className="text-xs bg-slate-600 hover:bg-slate-700 text-white py-1 px-3 rounded-md">Cancel</button>
                </div>
            </div>
        ) : (
            <p className="text-sm text-slate-200 whitespace-pre-wrap bg-slate-800/50 p-3 rounded-md">{currentValue}</p>
        )}
    </div>
  );
};


const ReviewView: React.FC<ReviewViewProps> = ({ result, studentSheet, onReset }) => {
  const [editableResult, setEditableResult] = useState(result);

  const handleUpdate = <K extends keyof EvaluationResult,>(field: K, value: EvaluationResult[K]) => {
      setEditableResult(prev => ({...prev, [field]: value}));
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8">
      {/* Left Column: Student Answer */}
      <div className="lg:w-1/2 w-full">
        <div className="sticky top-8">
            <h2 className="text-2xl font-bold text-center text-slate-300 mb-4">Student's Answer Sheet</h2>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 shadow-lg">
              <img src={studentSheet} alt="Student's answer sheet" className="w-full rounded-lg" />
            </div>
        </div>
      </div>

      {/* Right Column: AI Evaluation */}
      <div className="lg:w-1/2 w-full">
        <h2 className="text-2xl font-bold text-center text-slate-300 mb-4">AI Evaluation & Teacher Review</h2>
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-lg p-6 space-y-6">
            
            {/* Score */}
            <div className="text-center bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-slate-400">Score</h3>
                <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                    {editableResult.score} / {editableResult.maxScore}
                </p>
            </div>

            {/* Editable Fields */}
            <EditableField label="Overall Feedback" value={editableResult.overallFeedback} onSave={(val) => handleUpdate('overallFeedback', val)} isTextarea/>
            
            {/* Detailed Feedback */}
            <div>
                <h4 className="text-md font-semibold text-cyan-300 mb-2">Detailed Feedback</h4>
                <div className="space-y-3">
                    {editableResult.detailedFeedback.map((item, index) => (
                        <FeedbackItemCard key={index} item={item} />
                    ))}
                </div>
            </div>

            <EditableField label="Suggested Correct Answer" value={editableResult.rewrittenAnswer} onSave={(val) => handleUpdate('rewrittenAnswer', val)} isTextarea/>

            {/* Improvement Tips */}
            <div>
                 <h4 className="text-md font-semibold text-cyan-300 mb-2">Improvement Tips</h4>
                 <ul className="list-disc list-inside space-y-1 text-sm text-slate-300 bg-slate-800/50 p-3 rounded-md">
                     {editableResult.improvementTips.map((tip, index) => (
                         <li key={index}>{tip}</li>
                     ))}
                 </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-700">
                <button className="w-full flex-1 justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 focus:ring-offset-slate-900 transition-transform hover:scale-105">
                    Approve & Save
                </button>
                <button onClick={onReset} className="w-full flex-1 justify-center py-3 px-4 border border-slate-600 rounded-md shadow-sm text-sm font-medium text-slate-200 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-900 transition-transform hover:scale-105">
                    Evaluate Another
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewView;
