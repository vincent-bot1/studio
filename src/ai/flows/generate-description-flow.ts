'use server';
/**
 * @fileOverview A flow to generate a classifieds ad description.
 *
 * - generateDescriptionForAd - A function that creates a description based on an ad title.
 * - GenerateDescriptionOutput - The return type for the generateDescriptionForAd function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling, well-formatted description for the classifieds ad.'),
});
export type GenerateDescriptionOutput = z.infer<typeof GenerateDescriptionOutputSchema>;

export async function generateDescriptionForAd(adTitle: string): Promise<GenerateDescriptionOutput> {
  return generateDescriptionFlow(adTitle);
}

const generateDescriptionFlow = ai.defineFlow(
  {
    name: 'generateDescriptionFlow',
    inputSchema: z.string(),
    outputSchema: GenerateDescriptionOutputSchema,
  },
  async (adTitle) => {
    const { output } = await ai.generate({
      prompt: `Generate a compelling, well-formatted, and friendly classifieds ad description for the following item: "${adTitle}". 
      
      Make up some plausible details about the item's condition, features, and reason for selling to make the description sound authentic. 
      
      Keep it to 2-3 short paragraphs. Do not use markdown.`,
      model: ai.model('googleai/gemini-2.0-flash'),
      output: {
        schema: GenerateDescriptionOutputSchema,
      },
      config: {
        safetySettings: [
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ]
      }
    });
    
    return output!;
  }
);
