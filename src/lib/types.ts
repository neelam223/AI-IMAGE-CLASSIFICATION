export type Category = 'Food' | 'Clothes' | 'Animals' | 'Birds' | 'Objects' | 'Other';

export interface ClassificationResult {
  category: Category;
  description: string;
  suggestions: string[];
}

export interface ClassificationHistoryItem extends ClassificationResult {
  id: string;
  imageUrl: string;
  imageHint: string;
  timestamp: string; // Should be an ISO string
}
