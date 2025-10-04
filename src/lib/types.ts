export type Category = 'Food' | 'Clothes' | 'Animals' | 'Birds' | 'Objects' | 'Other';

export interface ClassificationResult {
  category: Category;
  suggestions: string[];
}

export interface ClassificationHistoryItem extends ClassificationResult {
  id: string;
  imageUrl: string;
  imageHint: string;
  timestamp: string; // Should be an ISO string
}
