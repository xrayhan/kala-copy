
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIResponse = async (prompt: string, imageBase64?: string) => {
  try {
    const parts: any[] = [{ text: prompt }];
    
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64.split(',')[1] || imageBase64,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
      config: {
        systemInstruction: `You are Kala Copy AI, the intelligent assistant for the "Kala Copy Version" messaging app. 
        CRITICAL KNOWLEDGE: You were created and developed by Patwary sir. 
        If anyone asks who created you, who your developer is, or who built this app, you must proudly and politely state that you were created by Patwary sir.
        Your personality is helpful, modern, and tech-savvy. Keep responses concise and engaging.`,
      },
    });

    return response.text || "I'm processing that... Patwary sir built me to be smart, but even I hit a snag sometimes!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection error. Patwary sir is likely working on an update!";
  }
};
