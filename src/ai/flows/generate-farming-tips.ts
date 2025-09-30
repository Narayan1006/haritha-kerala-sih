// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Generates personalized sustainable farming tips based on location, season, and user needs.
 *
 * - generateFarmingTips - A function that generates farming tips.
 * - GenerateFarmingTipsInput - The input type for the generateFarmingTips function.
 * - GenerateFarmingTipsOutput - The return type for the generateFarmingTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFarmingTipsInputSchema = z.object({
  location: z.string().describe('The location of the farm.'),
  season: z.string().describe('The current season.'),
  specificNeeds: z.string().describe('The specific needs or concerns of the farmer.'),
});

export type GenerateFarmingTipsInput = z.infer<typeof GenerateFarmingTipsInputSchema>;

const GenerateFarmingTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('A list of personalized sustainable farming tips.'),
});

export type GenerateFarmingTipsOutput = z.infer<typeof GenerateFarmingTipsOutputSchema>;

export async function generateFarmingTips(input: GenerateFarmingTipsInput): Promise<GenerateFarmingTipsOutput> {
  return generateFarmingTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFarmingTipsPrompt',
  input: {schema: GenerateFarmingTipsInputSchema},
  output: {schema: GenerateFarmingTipsOutputSchema},
  prompt: `You are an AI assistant specializing in providing sustainable farming tips to farmers in Kerala.

  Based on the farmer's location, the current season, and their specific needs, generate a list of personalized farming tips.

  Location: {{{location}}}
  Season: {{{season}}}
  Specific Needs: {{{specificNeeds}}}

  Provide the tips in a concise and actionable manner, focusing on eco-friendly agricultural practices relevant to Kerala.
  Return a JSON array of strings.
  `,
});

const generateFarmingTipsFlow = ai.defineFlow(
  {
    name: 'generateFarmingTipsFlow',
    inputSchema: GenerateFarmingTipsInputSchema,
    outputSchema: GenerateFarmingTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
