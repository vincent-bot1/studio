
'use server';
/**
 * @fileOverview A flow to generate an image for a classifieds ad.
 *
 * - generateImageForAd - A function that creates an image based on an ad title.
 * - GenerateImageOutput - The return type for the generateImageForAd function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit/zod';

const GenerateImageOutputSchema = z.object({
  imageUrl: z.string().describe("The data URI of the generated image. Expected format: 'data:image/png;base64,<encoded_data>'."),
});
export type GenerateImageOutput = z.infer<typeof GenerateImageOutputSchema>;

export async function generateImageForAd(adTitle: string): Promise<GenerateImageOutput> {
  return generateImageFlow(adTitle);
}

const generateImageFlow = ai.defineFlow(
  {
    name: 'generateImageFlow',
    inputSchema: z.string(),
    outputSchema: GenerateImageOutputSchema,
  },
  async (adTitle) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Generate a photorealistic, high-quality image of the following second-hand item for a classifieds website: "${adTitle}". The item should be presented attractively, as if for sale. It should be on a clean, neutral background. Do not include any text, logos, or people in the image.`,
      config: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
    });

    if (!media) {
      throw new Error('Image generation failed to return media.');
    }

    return { imageUrl: media.url };
  }
);
