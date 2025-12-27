
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult, PhotoCategory } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBio = async (keywords: string, style: string): Promise<string> => {
  const ai = getAI();
  const prompt = `Write a professional photographer bio based on these keywords: "${keywords}". The tone should be ${style}. Keep it under 150 words.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a creative copywriter specializing in artist biographies for elite photography portfolios."
      }
    });
    return response.text || "Unable to generate bio at this time.";
  } catch (error) {
    console.error("Bio Generation Error:", error);
    return "Something went wrong. Please check your API configuration.";
  }
};

export const analyzeImage = async (base64Image: string, mimeType: string): Promise<AIAnalysisResult | null> => {
  const ai = getAI();
  
  // Get valid categories for the prompt, excluding 'All'
  const categories = Object.values(PhotoCategory).filter(c => c !== PhotoCategory.ALL);

  const schema = {
    type: Type.OBJECT,
    properties: {
      caption: { type: Type.STRING, description: "A poetic caption for the photo." },
      category: { 
        type: Type.STRING, 
        description: `The most appropriate category for this photo from the following list: ${categories.join(', ')}.` 
      },
      tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "5 relevant mood or subject tags." },
      story: { type: Type.STRING, description: "A brief, compelling back-story or artistic intent for this image." },
      technicalInsights: { type: Type.STRING, description: "Hypothetical camera settings (Aperture, ISO, Shutter Speed) that would achieve this look." }
    },
    required: ["caption", "category", "tags", "story", "technicalInsights"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType } },
          { text: "Analyze this photograph and provide creative and technical insights in JSON format. Identify which category it belongs to." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim()) as AIAnalysisResult;
    }
    return null;
  } catch (error) {
    console.error("Image Analysis Error:", error);
    return null;
  }
};