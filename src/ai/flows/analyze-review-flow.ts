
'use server';
/**
 * @fileOverview A flow to analyze the sentiment of a user review.
 *
 * - analyzeReviewSentiment - A function that analyzes a review and returns its sentiment.
 * - AnalyzeReviewOutput - The return type for the analyzeReviewSentiment function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const AnalyzeReviewOutputSchema = z.object({
  sentiment: z.enum(['Positive', 'Negative', 'Neutral'])
    .describe('The overall sentiment of the review.'),
});
export type AnalyzeReviewOutput = z.infer<typeof AnalyzeReviewOutputSchema>;

export async function analyzeReviewSentiment(reviewText: string): Promise<AnalyzeReviewOutput> {
  return analyzeReviewFlow(reviewText);
}

const analyzeReviewFlow = ai.defineFlow(
  {
    name: 'analyzeReviewFlow',
    inputSchema: z.string(),
    outputSchema: AnalyzeReviewOutputSchema,
  },
  async (reviewText) => {
    const { output } = await ai.generate({
      prompt: `Analyze the sentiment of the following user review for a classifieds website. Classify it as 'Positive', 'Negative', or 'Neutral'.

      Review: "${reviewText}"
      
      Focus only on the sentiment. Provide the one-word classification as your output.`,
      model: ai.model('googleai/gemini-2.0-flash'),
      output: {
        schema: AnalyzeReviewOutputSchema,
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
