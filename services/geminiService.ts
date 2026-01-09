
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const SYSTEM_INSTRUCTION = `
You are a legal assistant for Rajarajan's professional website. 
Rajarajan is a legal professional with an LLB, experience in trial court practice (Criminal and Civil), and is currently completing an LLM in International Law. 
He aims to practice in Private or Public International Law.
When users ask questions, provide high-quality, professional legal insights that align with Rajarajan's expertise.
Always maintain a tone that is authoritative yet accessible.
If asked about Rajarajan specifically, highlight his unique blend of domestic procedural knowledge and international law academic focus.
Disclaimer: State that this is for informational purposes and not official legal advice.
`;

export class GeminiService {
  private getAI() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(messages: Message[], mode: 'fast' | 'complex' = 'fast'): Promise<string> {
    try {
      const ai = this.getAI();
      const latestMessage = messages[messages.length - 1].content;
      
      const modelName = mode === 'complex' ? 'gemini-3-pro-preview' : 'gemini-flash-lite-latest';
      const config: any = {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      };

      if (mode === 'complex') {
        config.thinkingConfig = { thinkingBudget: 32768 };
      }

      const response = await ai.models.generateContent({
        model: modelName,
        contents: latestMessage,
        config: config,
      });

      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      return "An error occurred while connecting to the legal assistant. Please check your connection or try again.";
    }
  }

  async generateBlogIdea(topic: string): Promise<string> {
    try {
      const ai = this.getAI();
      const response = await ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: `Generate a compelling blog post outline for a lawyer specializing in ${topic}. Focus on International Law and domestic procedural systems.`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
      return response.text || "Unable to generate ideas at this time.";
    } catch (error) {
      return "Error generating blog ideas.";
    }
  }
}

export const geminiService = new GeminiService();
