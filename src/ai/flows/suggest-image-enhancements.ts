'use server';
/**
 * @fileOverview Image enhancement suggestion AI agent.
 *
 * - suggestImageEnhancements - A function that suggests ways to improve a photo for better image classification.
 * - SuggestImageEnhancementsInput - The input type for the suggestImageEnhancements function.
 * - SuggestImageEnhancementsOutput - The return type for the suggestImageEnhancements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImageEnhancementsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SuggestImageEnhancementsInput = z.infer<typeof SuggestImageEnhancementsInputSchema>;

const SuggestImageEnhancementsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of suggestions to improve the photo.'),
});
export type SuggestImageEnhancementsOutput = z.infer<typeof SuggestImageEnhancementsOutputSchema>;

export async function suggestImageEnhancements(input: SuggestImageEnhancementsInput): Promise<SuggestImageEnhancementsOutput> {
  return suggestImageEnhancementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestImageEnhancementsPrompt',
  input: {schema: SuggestImageEnhancementsInputSchema},
  output: {schema: SuggestImageEnhancementsOutputSchema},
  prompt: `You are an expert photographer. You will suggest ways to improve the photo so that an AI image classifier is more likely to make a correct guess.

Here is the photo:

{{media url=photoDataUri}}

Suggest at least three distinct ways to improve the photo. Focus on lighting, focus, and composition.`,
});

const suggestImageEnhancementsFlow = ai.defineFlow(
  {
    name: 'suggestImageEnhancementsFlow',
    inputSchema: SuggestImageEnhancementsInputSchema,
    outputSchema: SuggestImageEnhancementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
