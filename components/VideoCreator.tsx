import React, { useState } from 'react';
import { Upload, Check, Video, Loader2 } from 'lucide-react';

interface Props {
  onGenerate: () => void;
  isGenerating: boolean;
}

const VideoCreator: React.FC<Props> = ({ onGenerate, isGenerating }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [style, setStyle] = useState('realistic');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  if (isGenerating) {
      return (
          <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center text-white p-6">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Video size={24} className="text-indigo-400" />
                </div>
              </div>
              <h2 className="mt-8 text-2xl font-bold">영상 생성 중...</h2>
              <p className="text-slate-400 mt-2 text-center animate-pulse">7개의 장면을 구성하고 있습니다...</p>
              <div className="w-64 h-2 bg-slate-800 rounded-full mt-6 overflow-hidden">
                  <div className="h-full bg-indigo-500 animate-[width_2s_ease-in-out_infinite]" style={{ width: '50%' }}></div>
              </div>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-2">미래 영상 만들기</h1>
      <p className="text-slate-400 text-sm mb-6">얼굴 사진을 업로드하여 주인공이 되어보세요.</p>

      {/* Upload Section */}
      <div className="mb-8">
        <label className="block w-full aspect-square max-w-xs mx-auto rounded-3xl border-2 border-dashed border-slate-600 bg-slate-800 hover:bg-slate-750 transition-colors flex flex-col justify-center items-center cursor-pointer relative overflow-hidden group">
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
          
          {previewUrl ? (
            <>
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-black/50 px-4 py-2 rounded-full text-sm font-bold">사진 변경</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-green-500 p-2 rounded-full shadow-lg">
                <Check size={16} />
              </div>
            </>
          ) : (
            <>
              <div className="bg-slate-700 p-4 rounded-full mb-3">
                <Upload size={32} className="text-slate-400" />
              </div>
              <span className="text-slate-400 font-medium">얼굴 사진 업로드</span>
              <span className="text-slate-500 text-xs mt-2">AI 학습에 사용되지 않습니다</span>
            </>
          )}
        </label>
      </div>

      {/* Options */}
      <div className="space-y-4 mb-24">
        <h3 className="font-bold text-lg">영상 스타일</h3>
        <div className="grid grid-cols-2 gap-3">
            {['실사', '애니메이션', '영화', '다큐'].map((s) => (
                <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${style === s ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-800 border-slate-700 text-slate-300'}`}
                >
                    {s}
                </button>
            ))}
        </div>
      </div>

      <div className="fixed bottom-6 left-0 right-0 px-6 flex justify-center">
        <button
          onClick={onGenerate}
          disabled={!selectedFile}
          className={`w-full max-w-md font-bold py-4 px-6 rounded-full flex items-center justify-center space-x-2 shadow-lg transition-all ${selectedFile ? 'bg-indigo-500 hover:bg-indigo-400 text-white' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
        >
          <Video size={20} />
          <span>영상 생성하기 (Sora)</span>
        </button>
      </div>
    </div>
  );
};

export default VideoCreator;