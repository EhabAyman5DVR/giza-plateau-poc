
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

/**
 * Transforms a user's photo into a historical Ancient Egyptian character using the Gemini API.
 */
export async function transformToBuilder(
  base64Image: string,
  rolePromptSuffix: string,
  stationName: string,
  scenarioPrompt: string
): Promise<string | null> {
  if (!API_KEY) {
    console.error("Gemini API Key is not configured.");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // Refined prompt: simplified and more descriptive to minimize safety filter triggers
  // focused on the "transformation" aspect without using potentially sensitive terminology.
  const prompt = `A professional historical recreation of the person in the attached photo. 
    They are transformed ${rolePromptSuffix}. 
    The setting is ${scenarioPrompt} at the ${stationName} in Ancient Egypt.
    Style: Cinematic, highly detailed, realistic historical photography. 
    Maintain the person's facial structure and recognizability while changing their clothing and environment to be 100% historically accurate to the Old Kingdom era. 
    No modern items, no text, no digital artifacts.`;

  try {
    const base64Data = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    const candidate = response.candidates?.[0];

    // Check if the content was blocked by safety filters
    if (candidate?.finishReason === 'SAFETY' || candidate?.finishReason === 'RECITATION') {
      console.warn(`Content generation blocked. Reason: ${candidate.finishReason}`);
      return "BLOCKED";
    }

    if (!candidate || !candidate.content || !candidate.content.parts) {
      console.error("Gemini API: Empty candidate or missing content parts.");
      return null;
    }

    for (const part of candidate.content.parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    return null;
  } catch (error) {
    console.error("Gemini transformation error:", error);
    return null;
  }
}
