import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateLovePoem = async (sender: string, recipient: string): Promise<string> => {
  if (!apiKey) {
    return "Roses are red, violets are blue, I need an API key, to write poems for you.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a short, romantic, and playful love poem from ${sender || 'a secret admirer'} to ${recipient || 'my love'}. 
      
      Specific instructions:
      1. Mix English and Yoruba language naturally.
      2. You MUST jokingly call her "omo sango" (implying she has a fiery or electric personality).
      3. Include playful Yoruba teasing or endearments (like 'shakara', 'oniduro mi', etc.).
      4. Make it sweet, funny, and deeply romantic.
      5. Maximum 8 lines. 
      6. Do not include any markdown formatting like bolding or titles.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.9,
      }
    });

    return response.text || "In every beat of my heart, a whisper of your name resides...";
  } catch (error) {
    console.error("Error generating poem:", error);
    return "My love for you is too deep for words, even for the stars to capture.";
  }
};