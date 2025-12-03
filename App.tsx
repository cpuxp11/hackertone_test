import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import TestRunner from './components/TestRunner';
import AnalysisResultView from './components/AnalysisResult';
import StoryBuilder from './components/StoryBuilder';
import VideoCreator from './components/VideoCreator';
import VisionBoard from './components/VisionBoard';
import { UserAnswer, AnalysisResult, StoryScene, VisionBoardData } from './types';
import { analyzePersonality, generateHeroStory, generateVisionBoardData } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [story, setStory] = useState<StoryScene[]>([]);
  const [visionData, setVisionData] = useState<VisionBoardData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const nextStep = () => setStep(prev => prev + 1);

  const handleTestComplete = async (completedAnswers: UserAnswer[]) => {
    setAnswers(completedAnswers);
    setIsLoading(true);
    
    try {
      const result = await analyzePersonality(completedAnswers);
      setAnalysis(result);
      setStep(2); // Go to Analysis Result
    } catch (error) {
      console.error(error);
      alert("분석에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateStory = async () => {
    if (!analysis) return;
    setIsLoading(true);
    try {
      const storyData = await generateHeroStory(answers, analysis.archetype.name);
      setStory(storyData);
      setStep(3); // Go to Story
    } catch (e) {
      console.error(e);
      alert("스토리 생성에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoToVideo = () => {
    setStep(4);
  };

  const handleGenerateVideoAndVision = async () => {
    if (!analysis) return;
    setIsLoading(true); 
    
    // Simulate Video Generation Delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    try {
      const data = await generateVisionBoardData(answers, analysis.archetype.name);
      setVisionData(data);
      setStep(5); // Go to Vision Board
    } catch (e) {
      console.error(e);
      alert("비전 보드 생성에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && step !== 4) { // Step 4 handles its own loading UI
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center text-white p-6">
        <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-400 animate-pulse">AI가 미래를 분석하고 있습니다...</p>
      </div>
    );
  }

  return (
    <div className="font-sans">
      {step === 0 && <Onboarding onStart={nextStep} />}
      {step === 1 && <TestRunner onComplete={handleTestComplete} />}
      {step === 2 && analysis && <AnalysisResultView result={analysis} onNext={handleCreateStory} />}
      {step === 3 && <StoryBuilder story={story} onNext={handleGoToVideo} />}
      {step === 4 && <VideoCreator onGenerate={handleGenerateVideoAndVision} isGenerating={isLoading} />}
      {step === 5 && visionData && analysis && <VisionBoard data={visionData} analysis={analysis} />}
    </div>
  );
};

export default App;