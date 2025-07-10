
'use server';
/**
 * @fileOverview A flow to analyze user-submitted problem reports.
 *
 * - reportProblem - A function that analyzes a problem description and returns a structured report.
 * - ReportProblemInput - The input type for the reportProblem function.
 * - ReportProblemOutput - The return type for the reportProblem function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ReportProblemInputSchema = z.object({
  description: z.string().describe('The user\'s detailed description of the problem they are facing.'),
  userEmail: z.string().optional().describe('The email of the user reporting the problem, if available.'),
});
export type ReportProblemInput = z.infer<typeof ReportProblemInputSchema>;

const ReportProblemOutputSchema = z.object({
  category: z.enum(['UI/UX Bug', 'Functionality Error', 'Login Issue', 'Performance', 'Feature Request', 'Other'])
    .describe('The category that best fits the reported problem.'),
  summary: z.string().describe('A concise, one-sentence summary of the issue.'),
  priority: z.enum(['Low', 'Medium', 'High', 'Critical']).describe('The estimated priority for addressing the issue.'),
  confirmationMessage: z.string().describe('A friendly confirmation message to show the user.'),
});
export type ReportProblemOutput = z.infer<typeof ReportProblemOutputSchema>;

export async function reportProblem(input: ReportProblemInput): Promise<ReportProblemOutput> {
  return reportProblemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reportProblemPrompt',
  input: { schema: ReportProblemInputSchema },
  output: { schema: ReportProblemOutputSchema },
  prompt: `You are an expert technical support analyst for a classifieds website. A user is reporting a problem. Your job is to analyze their report, categorize it, and create a structured summary for the engineering team.

    User's Report:
    "{{{description}}}"

    {{#if userEmail}}
    Reported by: {{{userEmail}}}
    {{/if}}

    Analyze the report and perform the following actions:
    1.  **Categorize the issue:** Based on the description, choose the most appropriate category: 'UI/UX Bug', 'Functionality Error', 'Login Issue', 'Performance', 'Feature Request', or 'Other'.
    2.  **Summarize the issue:** Write a clear, one-sentence summary of the problem.
    3.  **Assess priority:** Determine the priority level. 'Login Issue' or problems preventing core functionality should be 'High' or 'Critical'. Minor UI issues are 'Low'. Feature requests are 'Medium'.
    4.  **Write a confirmation message:** Create a friendly and reassuring message for the user, thanking them for their report and letting them know it has been received. For example: "Thank you for your report! We've logged the issue about the login button and our team will investigate."

    Provide the final analysis in the required output format.
    `,
    config: {
        safetySettings: [
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ]
      }
});

const reportProblemFlow = ai.defineFlow(
  {
    name: 'reportProblemFlow',
    inputSchema: ReportProblemInputSchema,
    outputSchema: ReportProblemOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
