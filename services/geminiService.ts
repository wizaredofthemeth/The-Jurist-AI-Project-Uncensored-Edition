import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION, DEEPER_LOOK_QUESTIONS_INSTRUCTION, DEEPER_LOOK_ANALYSIS_INSTRUCTION, REFINEMENT_INSTRUCTION, GNOSIS_PROTOCOL_INSTRUCTION } from '../constants';
import type { JuristResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    legalPerspective: {
      type: Type.STRING,
      description: 'A detailed legal analysis in layman\'s terms, citing U.S. law and the Constitution. This should be a comprehensive but easy-to-understand explanation of the relevant laws.',
    },
    biblicalPerspective: {
      type: Type.STRING,
      description: 'A contextual biblical analysis from the NKJV, citing book, chapter, and verse. This section should explore themes and teachings from the Bible that relate to the user\'s query.',
    },
    psychologicalPerspective: {
      type: Type.STRING,
      description: 'An applied psychological analysis, referencing principles of criminal psychology, behavioral patterns, and established psychological theories to provide insight into the motivations and thinking behind the legal and ethical issues.',
    },
    astroPsychicPerspective: {
      type: Type.STRING,
      description: 'An esoteric analysis combining parallel insights from Western and Chinese astrology, a summary of a simulated Past-Present-Future Tarot reading, and a predictive forecast based on psychic patternization and probability.',
    },
  },
  required: ['legalPerspective', 'biblicalPerspective', 'psychologicalPerspective', 'astroPsychicPerspective'],
};

export const getJuristAnalysis = async (query: string): Promise<JuristResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.6,
        topP: 0.95,
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);

    if (
      typeof parsedResponse.legalPerspective === 'string' &&
      typeof parsedResponse.biblicalPerspective === 'string' &&
      typeof parsedResponse.psychologicalPerspective === 'string' &&
      typeof parsedResponse.astroPsychicPerspective === 'string'
    ) {
      return parsedResponse as JuristResponse;
    } else {
      throw new Error("Invalid JSON structure received from API.");
    }
  } catch (error) {
    console.error("Error fetching or parsing Gemini response:", error);
    throw new Error("Failed to get analysis from Jurist AI.");
  }
};

export const getDeeperLookQuestions = async (query: string, analysis: JuristResponse): Promise<string[]> => {
    const prompt = DEEPER_LOOK_QUESTIONS_INSTRUCTION
        .replace('{query}', query)
        .replace('{analysis}', JSON.stringify(analysis, null, 2));

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        questions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    },
                    required: ['questions']
                }
            }
        });

        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);

        if (Array.isArray(parsedResponse.questions) && parsedResponse.questions.every((q: unknown) => typeof q === 'string')) {
            return parsedResponse.questions;
        } else {
            throw new Error("Invalid JSON structure for questions received from API.");
        }
    } catch(error) {
        console.error("Error fetching deeper look questions:", error);
        throw new Error("Failed to get deeper questions from Jurist AI.");
    }
};

interface DeeperAnalysisParams {
    originalQuery: string;
    initialResponse: JuristResponse;
    questions: string[];
    answers: string[];
}

export const getDeeperAnalysis = async ({ originalQuery, initialResponse, questions, answers }: DeeperAnalysisParams): Promise<string> => {
    const prompt = DEEPER_LOOK_ANALYSIS_INSTRUCTION
        .replace('{originalQuery}', originalQuery)
        .replace('{initialResponse}', JSON.stringify(initialResponse, null, 2))
        .replace('{questions}', JSON.stringify(questions))
        .replace('{answers}', JSON.stringify(answers));

    try {
         const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              temperature: 0.7,
              topP: 0.9,
            }
        });
        return response.text;
    } catch(error) {
        console.error("Error fetching final analysis:", error);
        throw new Error("Failed to get final analysis from Jurist AI.");
    }
};

interface RefinementParams extends DeeperAnalysisParams {
  finalAnalysis: string;
  refinementInstruction: string;
}

export const getRefinedAnalysis = async ({ originalQuery, initialResponse, questions, answers, finalAnalysis, refinementInstruction }: RefinementParams): Promise<string> => {
  const prompt = REFINEMENT_INSTRUCTION
    .replace('{originalQuery}', originalQuery)
    .replace('{initialResponse}', JSON.stringify(initialResponse, null, 2))
    .replace('{questions}', JSON.stringify(questions))
    .replace('{answers}', JSON.stringify(answers))
    .replace('{finalAnalysis}', finalAnalysis)
    .replace('{refinementInstruction}', refinementInstruction);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.75,
        topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching refined analysis:", error);
    throw new Error("Failed to get refined analysis from Jurist AI.");
  }
};

interface GnosisParams extends RefinementParams {
  refinedAnalysis: string;
}

export const getGnosisAnalysis = async ({ originalQuery, initialResponse, questions, answers, finalAnalysis, refinementInstruction, refinedAnalysis }: GnosisParams): Promise<string> => {
  const prompt = GNOSIS_PROTOCOL_INSTRUCTION
    .replace('{originalQuery}', originalQuery)
    .replace('{initialResponse}', JSON.stringify(initialResponse, null, 2))
    .replace('{questions}', JSON.stringify(questions))
    .replace('{answers}', JSON.stringify(answers))
    .replace('{finalAnalysis}', finalAnalysis)
    .replace('{refinementInstruction}', refinementInstruction)
    .replace('{refinedAnalysis}', refinedAnalysis);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 1.0,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching gnosis analysis:", error);
    throw new Error("Failed to achieve Gnosis.");
  }
};