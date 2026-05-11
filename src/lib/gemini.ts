import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export async function generateTeacherResponse(
  systemInstruction: string,
  messages: { role: 'user' | 'model'; parts: { text: string }[] }[],
  onChunk?: (text: string) => void
) {
  try {
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: messages,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    let fullText = '';
    for await (const chunk of responseStream) {
      if (chunk.text) {
        fullText += chunk.text;
        if (onChunk) onChunk(chunk.text);
      }
    }
    return fullText;
  } catch (error) {
    console.error("Error generating teacher response:", error);
    throw error;
  }
}
