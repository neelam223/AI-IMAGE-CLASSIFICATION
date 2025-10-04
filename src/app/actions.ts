'use server';

import { suggestImageEnhancements } from '@/ai/flows/suggest-image-enhancements';
import { classifyImage } from '@/ai/flows/classify-image';
import type { ClassificationResult } from '@/lib/types';

export async function getClassification(photoDataUri: string): Promise<ClassificationResult> {
  try {
    const enhancementPromise = suggestImageEnhancements({ photoDataUri });
    const classificationPromise = classifyImage({ photoDataUri });

    const [enhancementResult, classificationResult] = await Promise.all([
      enhancementPromise,
      classificationPromise,
    ]);

    const suggestions = enhancementResult.suggestions || ['No suggestions available.'];
    const { category, description } = classificationResult;

    return {
      category,
      description,
      suggestions,
    };
  } catch (error) {
    console.error('Error in getClassification:', error);
    // In case of an error from the AI, return a default/error response
    // to avoid breaking the user experience.
    throw new Error('Failed to classify image.');
  }
}
