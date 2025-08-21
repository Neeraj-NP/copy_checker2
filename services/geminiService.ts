
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { EvaluationResult } from '../types';
import { GEMINI_MODEL, SYSTEM_INSTRUCTION, RESPONSE_SCHEMA } from '../constants';

if (!process.env.API_KEY) {
  // This is a placeholder for environments where the key is not set.
  // In a real deployed application, this should be handled securely.
  // The environment is expected to have this variable pre-configured.
  console.warn("API_KEY environment variable not set. Using a placeholder. This will fail if not replaced.");
  process.env.API_KEY = "YOUR_API_KEY_HERE"; 
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const evaluateAnswerSheet = async (
  studentSheetBase64: string,
  answerKey: string,
  rubric: string
): Promise<EvaluationResult> => {
  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: studentSheetBase64.split(',')[1],
      },
    };

    const prompt = `
      Please evaluate the student's answer provided in the image.
      
      **Answer Key:**
      ${answerKey}
      
      **Marking Scheme / Rubric:**
      ${rubric}

      Analyze the student's response against the answer key and rubric, and provide a detailed evaluation in the required JSON format.
    `;

    const textPart = { text: prompt };

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.3,
      }
    });

    const responseText = response.text.trim();
    const result = JSON.parse(responseText) as EvaluationResult;
    
    // Basic validation
    if (!result || typeof result.score !== 'number' || !result.overallFeedback) {
        throw new Error("Invalid response format from AI model.");
    }
    
    return result;

  } catch (error) {
    console.error("Error evaluating with Gemini API:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("The configured API key is invalid. Please check your environment variables.");
    }
    throw new Error("Failed to get a valid evaluation from the AI model.");
  }
};
