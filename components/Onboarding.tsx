import React from 'react';
import { Sparkles, Video, Compass, ChevronRight } from 'lucide-react';

interface Props {
  onStart: () => void;
}

const Onboarding: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="flex-1 flex flex-col justify-center items-center text-center z-10 space-y-6 mt-10">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          AI로 찾는 나의 미래
        </h1>
        <p className="text-lg text-slate-300 max-w-md leading-relaxed">
          30문항·7분으로 나의 기질과 진로를 발견합니다.
        </p>

        <div className="grid grid-cols-1 gap-4 w-full max-w-sm mt-8">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl flex items-center space-x-4">
            <div className="bg-blue-500/20 p-3 rounded-full text-blue-400">
              <Compass size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">나의 기질 분석</h3>
              <p className="text-sm text-slate-400">30문항 심층 분석</p>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl flex items-center space-x-4">
            <div className="bg-purple-500/20 p-3 rounded-full text-purple-400">
              <Video size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">내 얼굴 기반 미래 영상</h3>
              <p className="text-sm text-slate-400">Sora AI로 미래 모습 생성</p>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl flex items-center space-x-4">
            <div className="bg-pink-500/20 p-3 rounded-full text-pink-400">
              <Sparkles size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">진로 추천 + 비전보드</h3>
              <p className="text-sm text-slate-400">나만의 로드맵 완성</p>
            </div>
          </div>
        </div>
      </div>

      <div className="z-10 mt-8 mb-4">
        <div className="bg-slate-800/80 p-4 rounded-lg mb-6 text-xs text-slate-400 text-center">
          <p>⏳ 약 7-12분 소요</p>
          <p className="mt-1">🔒 얼굴 데이터는 영상 생성 후 즉시 삭제됩니다.</p>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 px-6 rounded-full flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-500/30 text-lg"
        >
          <span>시작하기</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;