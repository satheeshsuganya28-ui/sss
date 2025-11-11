// This file is machine-generated - edit at your own risk.
'use server';
/**
 * @fileOverview Provides AI-powered jewelry suggestions based on a described style or occasion.
 *
 * - suggestJewelryForStyle - A function that takes a style or occasion description and returns suitable jewelry suggestions.
 * - StyleBasedJewelrySuggestionsInput - The input type for the suggestJewelryForStyle function.
 * - StyleBasedJewelrySuggestionsOutput - The return type for the suggestJewelryForStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StyleBasedJewelrySuggestionsInputSchema = z.object({
  styleDescription: z
    .string()
    .describe(
      'A description of the desired style, occasion, or personal preferences for jewelry.'
    ),
});
export type StyleBasedJewelrySuggestionsInput = z.infer<
  typeof StyleBasedJewelrySuggestionsInputSchema
>;

const StyleBasedJewelrySuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of jewelry suggestions based on the provided style description.'),
});
export type StyleBasedJewelrySuggestionsOutput = z.infer<
  typeof StyleBasedJewelrySuggestionsOutputSchema
>;

export async function suggestJewelryForStyle(
  input: StyleBasedJewelrySuggestionsInput
): Promise<StyleBasedJewelrySuggestionsOutput> {
  return styleBasedJewelrySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'styleBasedJewelrySuggestionsPrompt',
  input: {schema: StyleBasedJewelrySuggestionsInputSchema},
  output: {schema: StyleBasedJewelrySuggestionsOutputSchema},
  prompt: `You are a personal jewelry stylist for Karaikudi Jewels, an exclusive diamond jewelry shop.

  Based on the description of the desired style or occasion, provide a list of jewelry suggestions that would be suitable.

  Style Description: {{{styleDescription}}}
  Suggestions:`, // Ensure the output matches the schema.
});

const styleBasedJewelrySuggestionsFlow = ai.defineFlow(
  {
    name: 'styleBasedJewelrySuggestionsFlow',
    inputSchema: StyleBasedJewelrySuggestionsInputSchema,
    outputSchema: StyleBasedJewelrySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
