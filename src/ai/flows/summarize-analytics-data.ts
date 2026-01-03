'use server';

/**
 * @fileOverview A flow that summarizes user appointment analytics data for admins.
 *
 * - summarizeAnalyticsData - A function that generates a summary of user appointment analytics data.
 * - SummarizeAnalyticsDataInput - The input type for the summarizeAnalyticsData function.
 * - SummarizeAnalyticsDataOutput - The return type for the summarizeAnalyticsData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAnalyticsDataInputSchema = z.object({
  analyticsData: z
    .string()
    .describe('A string containing user appointment analytics data.'),
});
export type SummarizeAnalyticsDataInput = z.infer<
  typeof SummarizeAnalyticsDataInputSchema
>;

const SummarizeAnalyticsDataOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the user appointment analytics data, including key trends and insights.'
    ),
});
export type SummarizeAnalyticsDataOutput = z.infer<
  typeof SummarizeAnalyticsDataOutputSchema
>;

export async function summarizeAnalyticsData(
  input: SummarizeAnalyticsDataInput
): Promise<SummarizeAnalyticsDataOutput> {
  return summarizeAnalyticsDataFlow(input);
}

const summarizeAnalyticsDataPrompt = ai.definePrompt({
  name: 'summarizeAnalyticsDataPrompt',
  input: {schema: SummarizeAnalyticsDataInputSchema},
  output: {schema: SummarizeAnalyticsDataOutputSchema},
  prompt: `You are an AI assistant that summarizes user appointment analytics data for admins.  The admin is trying to understand key trends and insights, such as peak hours or popular services, without manually analyzing the data.

  Summarize the following analytics data:
  {{analyticsData}}`,
});

const summarizeAnalyticsDataFlow = ai.defineFlow(
  {
    name: 'summarizeAnalyticsDataFlow',
    inputSchema: SummarizeAnalyticsDataInputSchema,
    outputSchema: SummarizeAnalyticsDataOutputSchema,
  },
  async input => {
    const {output} = await summarizeAnalyticsDataPrompt(input);
    return output!;
  }
);
