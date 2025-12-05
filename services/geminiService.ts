

import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

// Helper to convert base64 string (data:image/...) to raw base64 for API
const cleanBase64 = (dataUrl: string) => {
  return dataUrl.split(',')[1] || dataUrl;
};

// Helper to find image in parts
const extractImageFromResponse = (response: any): string | null => {
  if (!response.candidates || response.candidates.length === 0) return null;
  const parts = response.candidates[0].content.parts;
  
  for (const part of parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const generateImage = async (prompt: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        // Nano banana models don't support responseMimeType/Schema
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Generate Image Error:", error);
    throw new Error(error.message || "Failed to generate image");
  }
};

export const editImage = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png' // Assuming PNG for simplicity, usually extracted from file
            }
          },
          { text: prompt }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No edited image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Edit Image Error:", error);
    throw new Error(error.message || "Failed to edit image");
  }
};

export const generatePromptFromImage = async (base64Image: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    // Using gemini-2.5-flash for multimodal image understanding
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png'
            }
          },
          { text: "Analyze this image and provide a highly detailed, descriptive text prompt that could be used to recreate this exact image using an AI image generator. Focus on subject matter, art style, lighting, color palette, composition, and mood." }
        ]
      }
    });

    return response.text || "Could not generate description.";
  } catch (error: any) {
    console.error("Image to Prompt Error:", error);
    throw new Error(error.message || "Failed to analyze image");
  }
};

export const generateThumbnail = async (prompt: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const enhancedPrompt = `YouTube thumbnail, high quality, catchy, 4k, ${prompt}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: enhancedPrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No thumbnail generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Generate Thumbnail Error:", error);
    throw new Error(error.message || "Failed to generate thumbnail");
  }
};

export const removeBackground = async (base64Image: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png'
            }
          },
          { text: "Remove the background from this image. Keep the main subject exactly as it is, but place it on a pure solid white background." }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Remove Background Error:", error);
    throw new Error(error.message || "Failed to remove background");
  }
};

export const generateHairStyle = async (base64Image: string, hairStyle: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png'
            }
          },
          { text: `Change the person's hair to a ${hairStyle} hairstyle. Keep the face, expression, and background exactly the same. Ensure the new hair looks realistic and blends naturally with the head.` }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Hair Style Error:", error);
    throw new Error(error.message || "Failed to generate hairstyle");
  }
};

export const generateChildhoodImage = async (base64Image: string, age: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png'
            }
          },
          { text: `Transform the person in this image into a ${age} year old child. Maintain the facial features, eye color, skin tone, and hair color to ensure resemblance to the original person. The output should be photorealistic.` }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Childhood Generator Error:", error);
    throw new Error(error.message || "Failed to generate childhood image");
  }
};

export const generateFutureImage = async (base64Image: string, age: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png'
            }
          },
          { text: `Transform the person in this image to look ${age} years old. Apply realistic aging effects such as wrinkles, skin texture changes, and hair greying while maintaining their identity and facial structure. Also, change the background to a distinct, realistic setting appropriate for the future context.` }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Future Me Generator Error:", error);
    throw new Error(error.message || "Failed to generate future image");
  }
};

export const generateGhibliArt = async (base64Image: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanData = cleanBase64(base64Image);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanData,
              mimeType: 'image/png'
            }
          },
          { text: "Transform this image into a high-quality Studio Ghibli anime style illustration. Retain the main composition and subject but apply the characteristic Ghibli art style: lush hand-painted nature backgrounds, vibrant colors, expressive character design with distinct facial features, soft lighting, and a whimsical, magical atmosphere. Make it look like a screenshot from a movie like Spirited Away or My Neighbor Totoro." }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Ghibli Art Generator Error:", error);
    throw new Error(error.message || "Failed to generate Ghibli art");
  }
};

export const changeCloth = async (personImage: string, clothImage: string): Promise<string> => {
  const ai = getClient();
  
  try {
    const cleanPerson = cleanBase64(personImage);
    const cleanCloth = cleanBase64(clothImage);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanPerson,
              mimeType: 'image/png'
            }
          },
          {
            inlineData: {
              data: cleanCloth,
              mimeType: 'image/png'
            }
          },
          { text: "Swap the clothes of the person in the first image with the clothes shown in the second image. Generate a high-quality, photorealistic result where the new clothes fit perfectly on the person. Maintain the person's identity, pose, and the original background." }
        ]
      }
    });

    const imageUrl = extractImageFromResponse(response);
    if (!imageUrl) {
      throw new Error("No image generated.");
    }
    return imageUrl;
  } catch (error: any) {
    console.error("Cloth Changer Error:", error);
    throw new Error(error.message || "Failed to change cloth");
  }
};