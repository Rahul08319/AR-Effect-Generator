
import { GoogleGenAI, Type } from "@google/genai";
import type { AREffect } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function generateEffectIdeas(prompt: string, style: string): Promise<AREffect> {
  const model = "gemini-2.5-pro";
  const systemInstruction = `You are an expert AR effect designer. Your task is to take a user's idea and a desired style, and generate a structured JSON object describing a complete AR effect. The description should be vivid, the user interaction should be clear and creative, and the asset list should detail all the necessary 2D graphical components.`;
  
  const fullPrompt = `AR Effect Idea: "${prompt}"\nStyle: "${style}"`;

  const response = await ai.models.generateContent({
    model,
    contents: fullPrompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A creative and catchy title for the AR effect." },
          description: { type: Type.STRING, description: "A detailed, vivid description of what the effect looks like and how it behaves on the user's face or in the environment." },
          userInteraction: { type: Type.STRING, description: "How the user interacts with the effect (e.g., 'Tap the screen to cycle through colors', 'Open mouth to trigger an animation')." },
          assetList: {
            type: Type.ARRAY,
            description: "A list of distinct 2D assets needed to build this effect. Each item should be a short, descriptive prompt suitable for an image generation model.",
            items: { type: Type.STRING }
          }
        },
        required: ["title", "description", "userInteraction", "assetList"]
      }
    }
  });

  try {
    const jsonText = response.text.trim();
    const effectData = JSON.parse(jsonText);
    return effectData as AREffect;
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    console.error("Raw response text:", response.text);
    throw new Error("Failed to parse AR effect data from the AI. The response was not valid JSON.");
  }
}

export async function generateImageAsset(prompt: string, style: string): Promise<string> {
    const model = 'imagen-4.0-generate-001';
    
    // Enhance prompt for better image generation results, incorporating the chosen style.
    const enhancedPrompt = `A single, clean asset of: "${prompt}". Artistic Style: ${style}. The image should be isolated on a pure white background for easy extraction, high resolution, digital art, suitable for an AR filter sprite.`;

    const response = await ai.models.generateImages({
        model,
        prompt: enhancedPrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
            aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    } else {
        throw new Error("Image generation failed or returned no images.");
    }
}
