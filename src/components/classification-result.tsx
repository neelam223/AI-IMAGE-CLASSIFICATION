import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Info } from 'lucide-react';
import type { ClassificationResult as ClassificationResultType } from '@/lib/types';
import { CategoryIcon } from './icons';
import { Badge } from './ui/badge';

type ClassificationResultProps = {
  isLoading: boolean;
  result: ClassificationResultType | null;
};

export function ClassificationResult({ isLoading, result }: ClassificationResultProps) {
  if (isLoading) {
    return <ClassificationResultSkeleton />;
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center text-center text-muted-foreground aspect-video rounded-lg bg-secondary/50 p-8">
        <Lightbulb className="h-12 w-12 mb-4" />
        <h3 className="font-headline text-lg font-semibold">Awaiting Image</h3>
        <p className="text-sm">Upload an image and click "Classify" to see the magic happen!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Predicted Category</h3>
        <Badge variant="secondary" className="text-lg py-1 px-4">
          <CategoryIcon category={result.category} className="mr-2 h-5 w-5" />
          <span className="font-semibold">{result.category}</span>
        </Badge>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center">
            <Info className="mr-2 h-4 w-4" />
            Image Classification
        </h3>
        <p className="text-sm text-foreground/90 bg-secondary/30 p-3 rounded-md border">{result.description}</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">AI Enhancement Tips</h3>
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-4">
            <ul className="space-y-2 text-sm text-primary-foreground/90">
              {result.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 mt-0.5 shrink-0 text-primary-foreground" />
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ClassificationResultSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-8 w-1/2" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <div className="space-y-2 p-4 border rounded-lg">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>
    </div>
  );
}
