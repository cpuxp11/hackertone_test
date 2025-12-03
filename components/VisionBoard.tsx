import React from 'react';
import { VisionBoardData, AnalysisResult } from '../types';
import { Share2, Download, Star, Target, MapPin } from 'lucide-react';

interface Props {
  data: VisionBoardData;
  analysis: AnalysisResult;
}

const VisionBoard: React.FC<Props> = ({ data, analysis }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 pb-24">
      <div className="text-center mb-8">
        <span className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold mb-2 uppercase tracking-wider">
          나의 미래 비전
        </span>
        <h1 className="text-3xl font-bold mb-1 break-keep">{analysis.archetype.name}</h1>
        <p className="text-slate-400 text-sm">{new Date().getFullYear() + 3}년 비전 보드</p>
      </div>

      {/* Main Visual Card */}
      <div className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl mb-8 relative group">
          <div className="aspect-[4/5] bg-slate-700 relative">
             <img 
               src="https://picsum.photos/600/800?grayscale" 
               alt="Future Self" 
               className="w-full h-full object-cover opacity-60 mix-blend-overlay"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
             
             <div className="absolute bottom-6 left-6 right-6">
                 <div className="flex items-center space-x-2 mb-2">
                     <Star className="text-yellow-400 fill-yellow-400" size={16} />
                     <span className="text-sm font-bold text-yellow-100">미래 마일스톤</span>
                 </div>
                 <h3 className="text-xl font-bold leading-tight mb-1 break-keep">{data.longTermGoal}</h3>
                 <p className="text-xs text-slate-300 opacity-80 line-clamp-2">{data.futureSelfImagePrompt}</p>
             </div>
          </div>
      </div>

      {/* Recommended Jobs */}
      <div className="mb-8">
        <h3 className="text-lg font-bold mb-4 flex items-center">
            <Target className="mr-2 text-indigo-400" size={20} />
            추천 직업
        </h3>
        <div className="space-y-3">
            {data.jobRecommendations.map((job, idx) => (
                <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                    <h4 className="font-bold text-indigo-300 break-keep">{job.title}</h4>
                    <p className="text-sm text-slate-400 mt-1 break-keep">{job.description}</p>
                </div>
            ))}
        </div>
      </div>

      {/* Roadmap */}
      <div className="mb-8">
        <h3 className="text-lg font-bold mb-4 flex items-center">
            <MapPin className="mr-2 text-pink-400" size={20} />
            액션 플랜
        </h3>
        <div className="relative border-l-2 border-slate-700 ml-3 pl-6 space-y-6">
            <div className="relative">
                <div className="absolute -left-[31px] bg-slate-900 border-2 border-indigo-500 w-4 h-4 rounded-full"></div>
                <span className="text-xs text-indigo-400 font-bold">Now</span>
                <p className="text-sm text-slate-300 mt-1">나의 유형 탐색 시작</p>
            </div>
            {data.milestones.map((m, i) => (
                <div key={i} className="relative">
                    <div className="absolute -left-[31px] bg-slate-700 w-4 h-4 rounded-full"></div>
                    <span className="text-xs text-slate-500 font-bold">Step {i + 1}</span>
                    <p className="text-sm text-slate-300 mt-1 break-keep">{m}</p>
                </div>
            ))}
            <div className="relative">
                 <div className="absolute -left-[31px] bg-pink-500 w-4 h-4 rounded-full shadow-lg shadow-pink-500/50"></div>
                 <span className="text-xs text-pink-400 font-bold">1년 목표</span>
                 <p className="font-bold text-white mt-1 break-keep">{data.shortTermGoal}</p>
            </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors border border-slate-700">
            <Download size={18} />
            <span>PDF 저장</span>
        </button>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-indigo-500/20">
            <Share2 size={18} />
            <span>공유하기</span>
        </button>
      </div>
    </div>
  );
};

export default VisionBoard;