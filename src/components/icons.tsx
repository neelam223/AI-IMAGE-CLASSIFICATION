import { Bird, Box, Dog, MoreHorizontal, Shirt, UtensilsCrossed, type LucideProps } from 'lucide-react';
import type { Category } from '@/lib/types';

export const categoryIcons: Record<Category, React.ComponentType<LucideProps>> = {
  Food: UtensilsCrossed,
  Clothes: Shirt,
  Animals: Dog,
  Birds: Bird,
  Objects: Box,
  Other: MoreHorizontal,
};

type CategoryIconProps = LucideProps & {
  category: Category | null;
};

export const CategoryIcon = ({ category, ...props }: CategoryIconProps) => {
  if (!category) return null;
  const Icon = categoryIcons[category];
  return <Icon {...props} />;
};
