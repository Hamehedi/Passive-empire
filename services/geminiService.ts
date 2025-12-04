import { GoogleGenAI, Type } from "@google/genai";
import { GeneratePostParams } from '../types';

const apiKey = process.env.API_KEY || ''; 
// Note: In a real app, strict error handling for missing keys is needed.

const ai = new GoogleGenAI({ apiKey });

export const geminiService = {
  generateBlogPost: async (params: GeneratePostParams) => {
    const model = 'gemini-2.5-flash';

    const prompt = `
      Write a blog post about "${params.topic}".
      Tone: ${params.tone || 'Professional'}.
      
      Return the response in JSON format with the following fields:
      - title: A catchy, SEO-friendly title.
      - content_html: The blog post body in semantic HTML format (use <h2>, <p>, <ul>, <li>, <strong>). Do not include <h1>, <html>, or <body> tags.
      - meta_description: A concise SEO meta description (max 150 characters).
    `;

    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content_html: { type: Type.STRING },
              meta_description: { type: Type.STRING }
            },
            required: ["title", "content_html", "meta_description"]
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No content generated");

      return JSON.parse(text) as { title: string; content_html: string; meta_description: string };

    } catch (error) {
      console.error("Gemini Generation Error:", error);
      throw error;
    }
  }
};
