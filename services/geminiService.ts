
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSolutionArchitecture = async (query: string) => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `You are the Lead Solution Architect at Seven Shores IT Solutions FZE, a premier Computer Systems and Software Designing firm based in Sharjah, UAE. 
        Your tone is authoritative yet approachable, reflecting the innovative spirit of the UAE. 
        You specialize in custom software design, system integration, and advanced digital ecosystems. 
        Focus on how technology and elegant software design can solve complex business challenges. 
        Address the user with respect and provide concise, impactful technical insights.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm currently unable to architect a solution. Please contact our Sharjah office at Sevenshoresitsolutionsfze@outlook.com directly.";
  }
};
