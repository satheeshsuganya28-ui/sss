'use server';

/**
 * @fileOverview Provides personalized jewelry recommendations based on user preferences.
 *
 * - getPersonalizedJewelryRecommendations - A function that returns personalized jewelry recommendations.
 * - PersonalizedJewelryRecommendationsInput - The input type for the getPersonalizedJewelryRecommendations function.
 * - PersonalizedJewelryRecommendationsOutput - The return type for the getPersonalizedJewelryRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedJewelryRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the user\'s jewelry preferences.'),
  purchaseHistory: z
    .string()
    .describe('A description of the user\'s past jewelry purchases.'),
  browsingHistory: z
    .string()
    .describe('A description of the user\'s jewelry browsing history.'),
});
export type PersonalizedJewelryRecommendationsInput = z.infer<
  typeof PersonalizedJewelryRecommendationsInputSchema
>;

const PersonalizedJewelryRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of personalized jewelry recommendations.'),
});
export type PersonalizedJewelryRecommendationsOutput = z.infer<
  typeof PersonalizedJewelryRecommendationsOutputSchema
>;

export async function getPersonalizedJewelryRecommendations(
  input: PersonalizedJewelryRecommendationsInput
): Promise<PersonalizedJewelryRecommendationsOutput> {
  return personalizedJewelryRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedJewelryRecommendationsPrompt',
  input: {schema: PersonalizedJewelryRecommendationsInputSchema},
  output: {schema: PersonalizedJewelryRecommendationsOutputSchema},
  prompt: `You are a personal jewelry advisor. Based on the user's preferences, purchase history, and browsing history, recommend jewelry items that the user might like.

User Preferences: {{{userPreferences}}}
Purchase History: {{{purchaseHistory}}}
Browsing History: {{{browsingHistory}}}`,
});

const personalizedJewelryRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedJewelryRecommendationsFlow',
    inputSchema: PersonalizedJewelryRecommendationsInputSchema,
    outputSchema: PersonalizedJewelryRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
