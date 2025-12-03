import React from 'react';
import { AnalysisResult } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { ArrowRight } from 'lucide-react';

interface Props {
  result: AnalysisResult;
  onNext: () => void;
}

const AnalysisResultView: React.FC<Props> = ({ result, onNext }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col items-center">
      <h2 className="text-lg font-medium text-slate-400 mb-2">분석 완료</h2>
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-6 text-center break-keep">
        {result.archetype.name}
      </h1>

      {/* Description Card */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 w-full max-w-md mb-6">
        <p className="text-slate-200 leading-relaxed mb-4 whitespace-pre-line">
          {result.archetype.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {result.archetype.traits.map((t, i) => (
            <span key={i} className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full font-semibold border border-indigo-500/30">
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full max-w-md h-64 bg-slate-800/30 rounded-2xl mb-8 relative">
        <h3 className="absolute top-4 left-4 text-xs font-bold text-slate-500 uppercase">핵심 스탯</h3>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.radar}>
            <PolarGrid stroke="#475569" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="My Stats"
              dataKey="A"
              stroke="#818cf8"
              strokeWidth={2}
              fill="#818cf8"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Matrix (Simplified Visual) */}
      <div className="w-full max-w-md bg-slate-800/30 rounded-2xl p-4 mb-24 flex items-center justify-between">
         <div className="flex flex-col items-center w-1/2 border-r border-slate-700">
             <span className="text-xs text-slate-500 uppercase mb-1">{result.matrix.labelX}</span>
             <span className="text-xl font-bold text-blue-400">{Math.abs(result.matrix.x)}/10</span>
         </div>
         <div className="flex flex-col items-center w-1/2">
             <span className="text-xs text-slate-500 uppercase mb-1">{result.matrix.labelY}</span>
             <span className="text-xl font-bold text-purple-400">{Math.abs(result.matrix.y)}/10</span>
         </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-6 left-0 right-0 px-6 flex justify-center">
        <button
          onClick={onNext}
          className="w-full max-w-md bg-white text-slate-900 font-bold py-4 px-6 rounded-full flex items-center justify-center space-x-2 shadow-xl hover:scale-[1.02] transition-transform"
        >
          <span>내 이야기 만들기</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default AnalysisResultView;