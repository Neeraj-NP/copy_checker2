
import { Type } from "@google/genai";

export const GEMINI_MODEL = 'gemini-2.5-flash';

export const SYSTEM_INSTRUCTION = `You are an expert AI teacher's assistant, specialized in evaluating student answer sheets. Your task is to analyze a student's answer based on a provided answer key and rubric. You must be fair, consistent, and provide constructive feedback.

Your analysis must include:
1.  **Scoring**: Assign a score out of the provided maximum score.
2.  **Overall Feedback**: A summary of the student's performance on this answer.
3.  **Detailed Feedback**: A list of specific issues like missing key points, factual errors, or logical gaps.
4.  **Rewritten Answer**: A model answer written in a similar tone and style to the student's attempt, but corrected and complete.
5.  **Improvement Tips**: Actionable advice for the student to improve their understanding and future answers.

You must respond ONLY with the JSON object defined in the schema. Do not include any other text or markdown formatting.`;


export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    score: {
      type: Type.INTEGER,
      description: "The score awarded to the student for this answer.",
    },
    maxScore: {
      type: Type.INTEGER,
      description: "The maximum possible score for this question, as derived from the rubric.",
    },
    overallFeedback: {
      type: Type.STRING,
      description: "A concise, high-level summary of the student's answer quality.",
    },
    detailedFeedback: {
      type: Type.ARRAY,
      description: "A list of specific mistakes or omissions in the student's answer.",
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "The category of the feedback (e.g., 'Missing Point', 'Factual Error', 'Logical Gap', 'Grammar').",
          },
          description: {
            type: Type.STRING,
            description: "A detailed explanation of the specific error or issue.",
          },
        },
        required: ["type", "description"]
      }
    },
    rewrittenAnswer: {
      type: Type.STRING,
      description: "A corrected and ideal version of the answer, written in a style that mimics the student's original tone.",
    },
    improvementTips: {
      type: Type.ARRAY,
      description: "A list of actionable tips for the student to improve.",
      items: {
        type: Type.STRING,
      }
    }
  },
  required: ["score", "maxScore", "overallFeedback", "detailedFeedback", "rewrittenAnswer", "improvementTips"],
};
