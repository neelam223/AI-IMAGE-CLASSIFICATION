'use server';
/**
 * @fileOverview An image classification AI agent.
 *
 * - classifyImage - A function that classifies an image.
 * - ClassifyImageInput - The input type for the classifyImage function.
 * - ClassifyImageOutput - The return type for the classifyImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { Category } from '@/lib/types';

const categories: Category[] = ['Food', 'Clothes', 'Animals', 'Birds', 'Objects', 'Other'];

const ClassifyImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of an object to classify, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ClassifyImageInput = z.infer<typeof ClassifyImageInputSchema>;

const ClassifyImageOutputSchema = z.object({
    category: z.enum(categories).describe('The category of the image.'),
    description: z.string().describe('A brief, one or two-sentence description of what the image contains.'),
});
export type ClassifyImageOutput = z.infer<typeof ClassifyImageOutputSchema>;

export async function classifyImage(input: ClassifyImageInput): Promise<ClassifyImageOutput> {
  return classifyImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyImagePrompt',
  input: {schema: ClassifyImageInputSchema},
  output: {schema: ClassifyImageOutputSchema},
  prompt: `You are an expert image classifier. Your task is to classify the given image into one of the following categories: ${categories.join(', ')}.

Also provide a brief, one or two-sentence description of what is in the image.

If the image does not fit into any of the categories, classify it as 'Other'.

Here is the image:

{{media url=photoDataUri}}`,
});

const classifyImageFlow = ai.defineFlow(
  {
    name: 'classifyImageFlow',
    inputSchema: ClassifyImageInputSchema,
    outputSchema: ClassifyImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
