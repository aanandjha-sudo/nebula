// This file holds the Genkit flow for summarizing AI search results.
'use server';

/**
 * @fileOverview Summarizes AI-enhanced search results for quick information access.
 *
 * - aiSearchSummarizer - A function to summarize search results.
 * - AiSearchSummarizerInput - Input type for the aiSearchSummarizer function.
 * - AiSearchSummarizerOutput - Return type for the aiSearchSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSearchSummarizerInputSchema = z.object({
  query: z.string().describe('The search query entered by the user.'),
  searchResults: z.string().describe('The search results from the search engine.'),
});
export type AiSearchSummarizerInput = z.infer<typeof AiSearchSummarizerInputSchema>;

const AiSearchSummarizerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the search results.'),
});
export type AiSearchSummarizerOutput = z.infer<typeof AiSearchSummarizerOutputSchema>;

export async function aiSearchSummarizer(input: AiSearchSummarizerInput): Promise<AiSearchSummarizerOutput> {
  return aiSearchSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSearchSummarizerPrompt',
  input: {schema: AiSearchSummarizerInputSchema},
  output: {schema: AiSearchSummarizerOutputSchema},
  prompt: `You are an AI assistant that summarizes search results for a user query.

  Query: {{{query}}}
  Search Results: {{{searchResults}}}

  Provide a concise and informative summary of the search results that directly addresses the user's query.`,
});

const aiSearchSummarizerFlow = ai.defineFlow(
  {
    name: 'aiSearchSummarizerFlow',
    inputSchema: AiSearchSummarizerInputSchema,
    outputSchema: AiSearchSummarizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
