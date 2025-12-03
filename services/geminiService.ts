import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserAnswer, AnalysisResult, StoryScene, VisionBoardData } from "../types";
import { QUESTIONS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const modelName = 'gemini-2.5-flash';

// Helper to format answers for the prompt
const formatAnswers = (answers: UserAnswer[]): string => {
  return answers.map(a => {
    const q = QUESTIONS.find(q => q.id === a.questionId);
    return `Q: ${q?.text} \nA: ${Array.isArray(a.selectedOption) ? a.selectedOption.join(', ') : a.selectedOption} ${a.textResponse ? `(Detail: ${a.textResponse})` : ''}`;
  }).join('\n\n');
};

export const analyzePersonality = async (answers: UserAnswer[]): Promise<AnalysisResult> => {
  const formattedAnswers = formatAnswers(answers);

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      archetype: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          traits: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["name", "description", "traits"]
      },
      matrix: {
        type: Type.OBJECT,
        properties: {
          x: { type: Type.NUMBER, description: "Value from -10 to 10" },
          y: { type: Type.NUMBER, description: "Value from -10 to 10" },
          labelX: { type: Type.STRING },
          labelY: { type: Type.STRING }
        },
        required: ["x", "y", "labelX", "labelY"]
      },
      radar: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            A: { type: Type.NUMBER, description: "Score 0-100" },
            fullMark: { type: Type.NUMBER }
          },
          required: ["subject", "A", "fullMark"]
        }
      }
    },
    required: ["archetype", "matrix", "radar"]
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: `Analyze the following 30 answers from a high school student and determine their personality archetype, matrix coordinates (X: Introvert/Extrovert, Y: Emotion/Logic), and 5 radar chart strengths (e.g., Creativity, Logic, Empathy, Leadership, Resilience). 
    
    IMPORTANT: Provide all text response in Korean (Hangul).
    Use a friendly, encouraging tone for the archetype description, suitable for a teenager.

    Answers:
    ${formattedAnswers}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as AnalysisResult;
  }
  throw new Error("Failed to analyze personality");
};

export const generateHeroStory = async (answers: UserAnswer[], archetype: string): Promise<StoryScene[]> => {
  const formattedAnswers = formatAnswers(answers);

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        phase: { type: Type.STRING }
      },
      required: ["title", "description", "phase"]
    }
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: `Based on the user's answers and their archetype "${archetype}", create a 7-step "Hero's Journey" story for their future self.
    The phases should loosely follow: 1. Call to Adventure, 2. Refusal/Doubt, 3. Meeting Mentor, 4. Crossing Threshold, 5. Tests/Allies, 6. Ordeal/Reward, 7. Return with Elixir.
    
    IMPORTANT: Provide all text response in Korean (Hangul).
    Keep the descriptions short (1-2 sentences) and written like a webtoon synopsis.

    Answers:
    ${formattedAnswers}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as StoryScene[];
  }
  throw new Error("Failed to generate story");
};

export const generateVisionBoardData = async (answers: UserAnswer[], archetype: string): Promise<VisionBoardData> => {
  const formattedAnswers = formatAnswers(answers);

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      jobRecommendations: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["title", "description"]
        }
      },
      shortTermGoal: { type: Type.STRING },
      longTermGoal: { type: Type.STRING },
      milestones: { type: Type.ARRAY, items: { type: Type.STRING } },
      futureSelfImagePrompt: { type: Type.STRING, description: "A detailed prompt to generate an image of the user's future self based on their style preferences" }
    },
    required: ["jobRecommendations", "shortTermGoal", "longTermGoal", "milestones", "futureSelfImagePrompt"]
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: `Generate vision board content for a student with archetype "${archetype}".
    Include 3 job recommendations, 1 short term goal (1 year), 1 long term goal (3 years), 3 milestones, and a text prompt to describe their future self image based on their style preference (e.g. realistic, anime).
    
    IMPORTANT: Provide all text fields (goals, milestones, job titles, descriptions) in Korean (Hangul), except for 'futureSelfImagePrompt' which should remain in English for the image generator.

    Answers:
    ${formattedAnswers}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as VisionBoardData;
  }
  throw new Error("Failed to generate vision board");
};