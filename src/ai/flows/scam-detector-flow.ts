
'use server';
/**
 * @fileOverview A flow to analyze a classifieds ad for potential scams.
 *
 * - analyzeAdForScams - A function that analyzes an ad and returns a safety assessment.
 * - ScamDetectorInput - The input type for the analyzeAdForScams function.
 * - ScamDetectorOutput - The return type for the analyzeAdForScams function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const ScamDetectorInputSchema = z.object({
  title: z.string().describe('The title of the classifieds ad.'),
  description: z.string().describe('The description of the classifieds ad.'),
  price: z.number().describe('The price of the item in the ad.'),
});
export type ScamDetectorInput = z.infer<typeof ScamDetectorInputSchema>;

export const ScamDetectorOutputSchema = z.object({
  isLikelyScam: z
    .boolean()
    .describe('Whether the ad is likely a scam or not based on the analysis.'),
  reason: z
    .string()
    .describe(
      'A brief, user-friendly explanation for the safety assessment. Provide a helpful tip or a warning.'
    ),
});
export type ScamDetectorOutput = z.infer<typeof ScamDetectorOutputSchema>;

export async function analyzeAdForScams(input: ScamDetectorInput): Promise<ScamDetectorOutput> {
  return scamDetectorFlow(input);
}

const scamDetectorFlow = ai.defineFlow(
  {
    name: 'scamDetectorFlow',
    inputSchema: ScamDetectorInputSchema,
    outputSchema: ScamDetectorOutputSchema,
  },
  async ({ title, description, price }) => {
    const { output } = await ai.generate({
      prompt: `You are a security expert for a classifieds website. Your job is to analyze ad content to detect potential scams.

      Analyze the following ad details:
      - Title: "${title}"
      - Description: "${description}"
      - Price: "${price}"

      Look for common scam tactics such as:
      - Prices that are too good to be true for the item.
      - Vague or generic descriptions.
      - Urgent language demanding quick payment.
      - Mention of unusual payment methods or requests to communicate outside the platform immediately.
      - Mismatches between the title and description.

      Based on your analysis, determine if it's a likely scam. 
      
      - If it seems safe, set 'isLikelyScam' to false and provide a general safety tip, like "Always meet in a public place and inspect the item before paying."
      - If it's suspicious, set 'isLikelyScam' to true and provide a specific, concise reason for the warning. For example, "The price seems unusually low for this item, which can be a red flag. Proceed with caution."
      
      Keep the reason to a single, clear sentence.`,
      model: ai.model('googleai/gemini-2.0-flash'),
      output: {
        schema: ScamDetectorOutputSchema,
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
