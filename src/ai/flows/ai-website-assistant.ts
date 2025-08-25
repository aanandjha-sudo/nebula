// The aiWebsiteAssistant flow provides best practice suggestions for editing deployed websites.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiWebsiteAssistantInputSchema = z.object({
  websiteContent: z
    .string()
    .describe('The HTML content of the website to be analyzed.'),
  userQuery: z
    .string()
    .describe('The specific question or area the user wants improvement suggestions for.'),
});
export type AiWebsiteAssistantInput = z.infer<typeof AiWebsiteAssistantInputSchema>;

const AiWebsiteAssistantOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of best practice suggestions for editing the website.'),
});
export type AiWebsiteAssistantOutput = z.infer<typeof AiWebsiteAssistantOutputSchema>;

export async function aiWebsiteAssistant(input: AiWebsiteAssistantInput): Promise<AiWebsiteAssistantOutput> {
  return aiWebsiteAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiWebsiteAssistantPrompt',
  input: {schema: AiWebsiteAssistantInputSchema},
  output: {schema: AiWebsiteAssistantOutputSchema},
  prompt: `You are an AI website assistant that provides best practice suggestions for editing a deployed website.

  The user will provide you with the website content and a specific question or area they want improvement suggestions for.

  Based on the website content and the user's query, you will provide a list of best practice suggestions for editing the website.

  Website Content: {{{websiteContent}}}
  User Query: {{{userQuery}}}

  Suggestions:`,
});

const aiWebsiteAssistantFlow = ai.defineFlow(
  {
    name: 'aiWebsiteAssistantFlow',
    inputSchema: AiWebsiteAssistantInputSchema,
    outputSchema: AiWebsiteAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
