'use server';

import { suggestImageEnhancements } from '@/ai/flows/suggest-image-enhancements';
import type { Category, ClassificationResult } from '@/lib/types';

const categories: Category[] = ['Food', 'Clothes', 'Animals', 'Birds', 'Objects', 'Other'];

export async function getClassification(photoDataUri: string): Promise<ClassificationResult> {
  // Simulate a delay for a more realistic experience
  await new Promise(resolve => setTimeout(resolve, 1500));

  try {
    const enhancementPromise = suggestImageEnhancements({ photoDataUri });

    // Mock category prediction
    const mockCategory = categories[Math.floor(Math.random() * categories.length)];

    const enhancementResult = await enhancementPromise;
    const suggestions = enhancementResult.suggestions || ['No suggestions available.'];

    return {
      category: mockCategory,
      suggestions,
    };
  } catch (error) {
    console.error('Error in getClassification:', error);
    // In case of an error from the AI, return a default response
    // to avoid breaking the user experience.
    const mockCategory = categories[Math.floor(Math.random() * categories.length)];
    return {
      category: mockCategory,
      suggestions: ['Could not get enhancement suggestions at this time.'],
    };
  }
}
