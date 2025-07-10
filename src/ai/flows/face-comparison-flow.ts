
'use server';
/**
 * @fileOverview A flow to compare two faces to verify a user's identity.
 *
 * - compareFacesForVerification - A function that compares a profile image with a selfie.
 * - FaceComparisonInput - The input type for the compareFacesForVerification function.
 * - FaceComparisonOutput - The return type for the compareFacesForVerification function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const FaceComparisonInputSchema = z.object({
  profileImageDataUri: z
    .string()
    .describe(
      "The user's profile picture, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  selfieImageDataUri: z
    .string()
    .describe(
      "The user's selfie, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FaceComparisonInput = z.infer<typeof FaceComparisonInputSchema>;

export const FaceComparisonOutputSchema = z.object({
  isMatch: z
    .boolean()
    .describe(
      'Whether the person in the selfie is the same as the person in the profile picture.'
    ),
  reason: z
    .string()
    .describe(
      'A brief, user-friendly explanation for the verification result. E.g., "Verification successful!" or "Faces do not match."'
    ),
});
export type FaceComparisonOutput = z.infer<typeof FaceComparisonOutputSchema>;

export async function compareFacesForVerification(
  input: FaceComparisonInput
): Promise<FaceComparisonOutput> {
  return faceComparisonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faceComparisonPrompt',
  input: { schema: FaceComparisonInputSchema },
  output: { schema: FaceComparisonOutputSchema },
  prompt: `You are a highly accurate AI-powered identity verification system. Your task is to determine if the person in the provided selfie image is the same person as in the profile picture.

    Analyze the two images provided:
    - Profile Picture: {{media url=profileImageDataUri}}
    - Selfie: {{media url=selfieImageDataUri}}
    
    Critically compare facial features such as eye shape, nose, jawline, and any unique identifiers. Account for minor variations in lighting, angle, and expression.
    
    - If you are confident the faces match, set 'isMatch' to true and provide a positive confirmation message as the reason.
    - If the faces do not match, or if you cannot confirm a match (e.g., poor image quality, face obstructed), set 'isMatch' to false and provide a clear, concise reason for the failure.
    `,
});

const faceComparisonFlow = ai.defineFlow(
  {
    name: 'faceComparisonFlow',
    inputSchema: FaceComparisonInputSchema,
    outputSchema: FaceComparisonOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
