
import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageInput } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

const dataUrlToBase64 = (dataUrl: string): string => {
    return dataUrl.split(',')[1];
};

export const editImage = async (images: ImageInput[], prompt: string): Promise<string> => {
    try {
        const imageParts = await Promise.all(
            images.map(async (image) => {
                let base64Data: string;
                if (image.file) {
                    base64Data = await fileToBase64(image.file);
                } else if (image.base64) {
                    base64Data = dataUrlToBase64(image.base64);
                } else {
                    throw new Error("Image input must contain either a file or a base64 string.");
                }

                return {
                    inlineData: {
                        data: base64Data,
                        mimeType: image.mimeType,
                    },
                };
            })
        );
        
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [...imageParts, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes = part.inlineData.data;
                const mimeType = part.inlineData.mimeType;
                return `data:${mimeType};base64,${base64ImageBytes}`;
            }
        }

        throw new Error('No image was generated in the response.');
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate image with Gemini API.");
    }
};
