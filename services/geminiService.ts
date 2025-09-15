import { GoogleGenAI, Type, Modality } from "@google/genai";
import { DesignFormData, DesignResult } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want a more user-friendly error handling mechanism.
  // For this example, throwing an error is sufficient.
  throw new Error("API_KEY environment variable not set. Please follow the setup instructions.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateDesignConcept(formData: DesignFormData): Promise<DesignResult> {
    const prompt = `
    You are an expert sustainable architect. Based on the following requirements, generate a concept for an eco-friendly building.

    Location & Climate:
    - Climate Zone: ${formData.climateZone}
    - Latitude: ${formData.latitude}
    - Temperature Range: ${formData.minTemp}°C to ${formData.maxTemp}°C
    - Annual Precipitation: ${formData.precipitation} mm
    - Average Humidity: ${formData.humidity}%

    Building Specifications:
    - Type: ${formData.buildingType}
    - Floor Area: ${formData.floorArea} m²
    - Stories: ${formData.stories}
    - Bedrooms (if residential): ${formData.bedrooms}
    - Key Desires: ${formData.keyDesires}
    - Style Preferences: ${formData.stylePreferences}

    Your response MUST be a JSON object.
  `;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                description: {
                    type: Type.STRING,
                    description: "A detailed paragraph describing the architectural design, sustainable features (like solar panels, rainwater harvesting, green roofs, passive heating/cooling), materials, and overall aesthetic."
                },
                imagePrompts: {
                    type: Type.OBJECT,
                    properties: {
                        front: { type: Type.STRING, description: "A detailed, photorealistic prompt for the front exterior view. Include style, materials, lighting, and environment." },
                        side: { type: Type.STRING, description: "A detailed, photorealistic prompt for the side exterior view, showing different features." },
                        top: { type: Type.STRING, description: "A detailed, photorealistic prompt for an aerial/top-down view showing the roof (e.g., solar panels, green roof) and site layout." },
                        living: { type: Type.STRING, description: "A detailed, photorealistic prompt for the living room interior. Describe furniture, materials, lighting, and view outside." },
                        kitchen: { type: Type.STRING, description: "A detailed, photorealistic prompt for the kitchen interior. Mention appliances, materials, and connection to other spaces." },
                        bedroom: { type: Type.STRING, description: "A detailed, photorealistic prompt for the main bedroom interior. Emphasize atmosphere, light, and materials." },
                    },
                    required: ["front", "side", "top", "living", "kitchen", "bedroom"]
                },
                styleId: {
                    type: Type.STRING,
                    description: "A unique, consistent style identifier string (e.g., 'modern-scandi-timber-123') to be appended to all image generation prompts to maintain visual consistency."
                }
            },
            required: ["description", "imagePrompts", "styleId"]
        }
    }
  });

  const jsonText = response.text.trim();
  try {
    return JSON.parse(jsonText) as DesignResult;
  } catch (e) {
    console.error("Failed to parse JSON response from Gemini:", jsonText);
    throw new Error("Received an invalid format from the AI. Please try again.");
  }
}

export async function generateImage(prompt: string, styleId: string): Promise<string> {
    const fullPrompt = `4k, HDR, professional architectural photography of: ${prompt}. Style ID: ${styleId}`;
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
        throw new Error("Image generation failed to produce an image.");
    }
}

export async function editImage(prompt: string, styleId: string, base64Image?: {data: string, mimeType: string}): Promise<string> {
    const fullPrompt = `Professional architectural photography of: ${prompt}. Style ID: ${styleId}`;

    const parts: any[] = [{ text: fullPrompt }];

    if (base64Image) {
        parts.unshift({
            inlineData: {
                data: base64Image.data,
                mimeType: base64Image.mimeType,
            },
        });
    }

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: { parts },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error("Image editing failed to produce an image.");
}
