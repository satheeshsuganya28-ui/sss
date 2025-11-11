'use server';

/**
 * @fileOverview AI-powered product description generator for jewelry.
 *
 * - generateProductDescription - A function that generates product descriptions.
 * - ProductDescriptionInput - The input type for the generateProductDescription function.
 * - ProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductDescriptionInputSchema = z.object({
  name: z.string().describe('The name of the jewelry product.'),
  category: z.string().describe('The category of the jewelry (e.g., necklace, earrings, ring).'),
  metal: z.string().describe('The type of metal used (e.g., gold, silver, platinum).'),
  gemstones: z.string().describe('A description of the gemstones used, including type and cut.'),
  style: z.string().describe('The style of the jewelry (e.g., modern, classic, vintage).'),
  description: z.string().optional().describe('Optional existing description to be improved.'),
});
export type ProductDescriptionInput = z.infer<typeof ProductDescriptionInputSchema>;

const ProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling and detailed product description.'),
});
export type ProductDescriptionOutput = z.infer<typeof ProductDescriptionOutputSchema>;

export async function generateProductDescription(
  input: ProductDescriptionInput
): Promise<ProductDescriptionOutput> {
  return productDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productDescriptionPrompt',
  input: {schema: ProductDescriptionInputSchema},
  output: {schema: ProductDescriptionOutputSchema},
  prompt: `You are a skilled copywriter specializing in crafting captivating product descriptions for high-end jewelry. Use the provided attributes to create an engaging and informative description.

Product Name: {{name}}
Category: {{category}}
Metal: {{metal}}
Gemstones: {{gemstones}}
Style: {{style}}

{{#if description}}
Current Description: {{description}}

Improve the provided description.
{{/if}}

Write a compelling product description:
`,
});

const productDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'productDescriptionGeneratorFlow',
    inputSchema: ProductDescriptionInputSchema,
    outputSchema: ProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
