import React, { useState, useEffect, useRef } from 'react';
import { UserAnswer, Question } from '../types';
import { QUESTIONS } from '../constants';
import { ArrowLeft } from 'lucide-react';

interface Props {
  onComplete: (answers: UserAnswer[]) => void;
}

const TestRunner: React.FC<Props> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [inputText, setInputText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const question = QUESTIONS[currentIdx];
  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;

  useEffect(() => {
    if (question.hasTextInput || question.type === 'text') {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
    setInputText('');
  }, [currentIdx, question]);

  const handleSelectOption = (value: string) => {
    if (isAnimating) return;
    
    // For pure choices:
    if (question.type === 'choice' || question.type === 'binary') {
        saveAnswer(value);
    } else if (question.type === 'complex') {
        saveAnswer(value, inputText);
    }
  };

  const saveAnswer = (selectedOption?: string, textResponse?: string) => {
    const answer: UserAnswer = {
      questionId: question.id,
      selectedOption,
      textResponse
    };

    setAnswers(prev => [...prev.filter(a => a.questionId !== question.id), answer]);
    
    if (currentIdx < QUESTIONS.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIdx(prev => prev + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      onComplete([...answers, answer]);
    }
  };

  const handleNext = () => {
    if (question.type === 'text' && inputText.trim().length > 0) {
        saveAnswer(undefined, inputText);
    } else if (question.type === 'complex' && answers.find(a => a.questionId === question.id)) {
        const currentAnswer = answers.find(a => a.questionId === question.id);
        if (currentAnswer) {
             saveAnswer(currentAnswer.selectedOption as string, inputText);
        }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white overflow-hidden">
      {/* Progress Bar */}
      <div className="w-full h-2 bg-slate-800">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-6 relative max-w-md mx-auto w-full">
        {/* Question Card */}
        <div 
          className={`w-full bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform ${isAnimating ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'}`}
        >
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase mb-4 block">
            {question.category} • {currentIdx + 1}/{QUESTIONS.length}
          </span>
          
          <h2 className="text-2xl font-bold mb-8 leading-snug break-keep">
            {question.text}
          </h2>

          <div className="space-y-3">
            {/* Options */}
            {question.options?.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelectOption(opt.value)}
                className="w-full p-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-left transition-colors font-medium active:scale-95 transform duration-100 border border-transparent hover:border-indigo-500/50"
              >
                {opt.label}
              </button>
            ))}

            {/* Text Input for Complex or Text Only */}
            {(question.type === 'text' || question.hasTextInput) && (
              <div className="mt-4 animate-fadeIn">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={question.textInputPlaceholder}
                  maxLength={question.maxChars || 100}
                  className="w-full bg-slate-900 border border-slate-600 rounded-xl p-4 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-500"
                />
                
                <button
                  onClick={handleNext}
                  disabled={!inputText.trim()}
                  className="mt-4 w-full bg-indigo-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl hover:bg-indigo-500 transition-colors"
                >
                  다음
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestRunner;