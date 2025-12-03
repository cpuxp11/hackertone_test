import React from 'react';
import { StoryScene } from '../types';
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react';

interface Props {
  story: StoryScene[];
  onNext: () => void;
}

const StoryBuilder: React.FC<Props> = ({ story, onNext }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 pb-24">
      <div className="flex items-center space-x-2 mb-6">
        <BookOpen className="text-indigo-400" size={24} />
        <h1 className="text-2xl font-bold">나의 영웅 스토리</h1>
      </div>

      <div className="space-y-6">
        {story.map((scene, idx) => (
          <div key={idx} className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-lg animate-fadeIn" style={{ animationDelay: `${idx * 100}ms` }}>
            <div className="bg-slate-700/50 px-4 py-2 border-b border-slate-700 flex justify-between items-center">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Scene {idx + 1}</span>
              <span className="text-xs text-slate-400">{scene.phase}</span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold mb-2 text-white break-keep">{scene.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{scene.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-6 left-0 right-0 px-6 flex justify-center bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent pt-10">
        <button
          onClick={onNext}
          className="w-full max-w-md bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold py-4 px-6 rounded-full flex items-center justify-center space-x-2 shadow-lg hover:shadow-pink-500/25 transition-all"
        >
          <Sparkles size={20} />
          <span>미래 영상 생성하기</span>
        </button>
      </div>
    </div>
  );
};

export default StoryBuilder;