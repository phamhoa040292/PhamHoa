import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Removes the background from an image using the Gemini API based on a user prompt and a chosen background color.
 * @param imageDataUrl The data URL of the image to process.
 * @param userPrompt A text description of the object to isolate.
 * @param backgroundColor The desired background color ('transparent' or a hex code).
 * @returns A promise that resolves to the data URL of the processed image.
 */
export const removeBackground = async (imageDataUrl: string, userPrompt: string, backgroundColor: string): Promise<string> => {
  try {
    const parts = imageDataUrl.split(',');
    if (parts.length !== 2) {
      throw new Error("Invalid image data URL format.");
    }
    const mimeType = parts[0].match(/:(.*?);/)?.[1];
    const base64Image = parts[1];

    if (!mimeType) {
      throw new Error("Could not determine MIME type from data URL.");
    }
    
    const backgroundInstruction = backgroundColor === 'transparent'
      ? 'Remove the rest of the background completely, making it transparent.'
      : `Replace the rest of the background with a solid ${backgroundColor} color.`;

    const textPrompt = `From the image provided, please isolate the following object: "${userPrompt}". ${backgroundInstruction} The output must be a PNG image of only the isolated object with the specified background.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: textPrompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
          const processedMimeType = part.inlineData.mimeType;
          const processedBase64Data = part.inlineData.data;
          return `data:${processedMimeType};base64,${processedBase64Data}`;
        }
      }
    }

    throw new Error("AI did not return an image. Please try a different image or prompt.");
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("The API key is invalid. Please check your configuration.");
    }
    throw new Error("Failed to process the image with AI. The service may be busy or the prompt could not be understood.");
  }
};

/**
 * Upscales an image to a higher resolution using the Gemini API.
 * @param imageDataUrl The data URL of the image to upscale.
 * @returns A promise that resolves to the data URL of the upscaled image.
 */
export const upscaleImage = async (imageDataUrl: string): Promise<string> => {
  try {
    const parts = imageDataUrl.split(',');
    if (parts.length !== 2) {
      throw new Error("Invalid image data URL format.");
    }
    const mimeType = parts[0].match(/:(.*?);/)?.[1];
    const base64Image = parts[1];

    if (!mimeType) {
      throw new Error("Could not determine MIME type from data URL.");
    }

    const textPrompt = "Upscale this image. Increase its resolution and enhance details while maintaining the original art style. The output must be a high-quality PNG image.";
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: textPrompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
          const processedMimeType = part.inlineData.mimeType;
          const processedBase64Data = part.inlineData.data;
          return `data:${processedMimeType};base64,${processedBase64Data}`;
        }
      }
    }

    throw new Error("AI did not return an upscaled image. Please try again.");
  } catch (error) {
    console.error("Error calling Gemini API for upscaling:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("The API key is invalid. Please check your configuration.");
    }
    throw new Error("Failed to upscale the image with AI.");
  }
};
