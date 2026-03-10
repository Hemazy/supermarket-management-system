'use server';
/**
 * @fileOverview An AI agent for generating marketing-ready product descriptions and taglines.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  category: z.string().describe('The category the product belongs to (e.g., Beverages, Snacks, Household items, Groceries).'),
  keyFeatures: z.array(z.string()).describe('A list of key features or selling points of the product.').min(1, 'At least one key feature is required.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A marketing-ready, engaging product description of about 100-150 words.'),
  taglines: z.array(z.string()).describe('A list of 3-5 catchy marketing taglines for the product.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter for a supermarket. Your task is to create compelling product descriptions and catchy taglines for products based on their details.

Use the provided product name, category, and key features to craft a marketing-ready product description and a list of taglines.

Product Name: {{{productName}}}
Category: {{{category}}}
Key Features:
{{#each keyFeatures}}
- {{{this}}}
{{/each}}

Generate a marketing-ready product description (about 100-150 words) and 3-5 catchy taglines based on the information provided. Ensure the output is formatted as JSON according to the specified schema.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
