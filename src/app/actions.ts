'use server';

import { suggestImageEnhancements } from '@/ai/flows/suggest-image-enhancements';
import { classifyImage } from '@/ai/flows/classify-image';
import type { ClassificationResult, Category } from '@/lib/types';

export async function getClassification(photoDataUri: string): Promise<ClassificationResult> {
  let classificationResult: { category: Category; description: string } | null = null;
  let enhancementResult: { suggestions: string[] } | null = null;

  // Perform classification
  try {
    const result = await classifyImage({ photoDataUri });
    classificationResult = result;
  } catch (error) {
    console.error('Error in classifyImage:', error);
    // Continue even if this fails, we can return default values
  }

  // Perform enhancement suggestion
  try {
    const result = await suggestImageEnhancements({ photoDataUri });
    enhancementResult = result;
  } catch (error) {
    console.error('Error in suggestImageEnhancements:', error);
    // Continue even if this fails
  }

  // If both failed, then we throw an error.
  if (!classificationResult && !enhancementResult) {
    throw new Error('Failed to process image.');
  }

  // Combine results, using defaults for any failed calls.
  const suggestions = enhancementResult?.suggestions ?? [
    'AI enhancement tips are currently unavailable.',
  ];
  const category = classificationResult?.category ?? 'Other';
  const description =
    classificationResult?.description ??
    'The AI was unable to provide a description for this image.';

  return {
    category,
    description,
    suggestions,
  };
}
