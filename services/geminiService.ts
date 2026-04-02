
import { GoogleGenAI, Type } from "@google/genai";
import { PostTone } from "../types";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generatePostCaption = async (prompt: string, tone: PostTone): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a compelling Facebook post about: "${prompt}". 
    The tone should be ${tone}. 
    Include relevant hashtags and emojis. 
    Make it engaging and formatted for easy reading. 
    Only return the post text, no meta-commentary.`,
  });

  return response.text || "Could not generate caption.";
};

export const generatePostImage = async (prompt: string, caption: string): Promise<string> => {
  const ai = getAIClient();
  
  // Use a more descriptive prompt for the image based on the caption context
  const imagePrompt = `A high-quality, professional, and visually stunning social media photo for a Facebook post about: ${prompt}. Context of the post: ${caption.substring(0, 200)}. Aesthetic: modern, bright, high resolution, photorealistic.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: imagePrompt }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("Image generation failed");
  return imageUrl;
};
