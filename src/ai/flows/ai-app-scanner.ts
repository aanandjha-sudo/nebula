// This file holds the Genkit flow for scanning uploaded apps for malicious code.
'use server';

/**
 * @fileOverview Scans application code for security vulnerabilities and malicious content.
 *
 * - aiAppScanner - A function to scan an application.
 * - AiAppScannerInput - Input type for the aiAppScanner function.
 * - AiAppScannerOutput - Return type for the aiAppScanner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAppScannerInputSchema = z.object({
  appContent: z.string().describe('The code content of the application to be scanned.'),
});
export type AiAppScannerInput = z.infer<typeof AiAppScannerInputSchema>;

const AiAppScannerOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the application code is safe.'),
  reason: z.string().describe('The reason why the application is considered safe or unsafe.'),
});
export type AiAppScannerOutput = z.infer<typeof AiAppScannerOutputSchema>;

export async function aiAppScanner(input: AiAppScannerInput): Promise<AiAppScannerOutput> {
  return aiAppScannerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAppScannerPrompt',
  input: {schema: AiAppScannerInputSchema},
  output: {schema: AiAppScannerOutputSchema},
  prompt: `You are a security expert specializing in detecting malicious code in user-uploaded applications.
  Analyze the following application code to determine if it contains any malware, viruses, phishing attempts, obfuscated tracking scripts, or other security threats.

  Set 'isSafe' to false if you find any potential threat, and provide a clear 'reason' for your determination.
  If the code appears safe, set 'isSafe' to true.

  Application Content:
  {{{appContent}}}
  `,
});

const aiAppScannerFlow = ai.defineFlow(
  {
    name: 'aiAppScannerFlow',
    inputSchema: AiAppScannerInputSchema,
    outputSchema: AiAppScannerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
