'use client';

import { useState, useTransition, useEffect } from 'react';
import { AppHeader } from '@/components/header';
import { ImageUploader } from '@/components/image-uploader';
import { ClassificationResult } from '@/components/classification-result';
import { History } from '@/components/history';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { getClassification } from './actions';
import { useToast } from '@/hooks/use-toast';
import type { ClassificationHistoryItem, ClassificationResult as ClassificationResultType } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<ClassificationResultType | null>(null);
  const [history, setHistory] = useState<ClassificationHistoryItem[]>([]);

  useEffect(() => {
    // Generate placeholder history on the client to avoid hydration errors
    const placeholderHistory = PlaceHolderImages.map((img, index) => ({
      id: `hist-${index}-${Date.now()}`,
      imageUrl: img.imageUrl,
      imageHint: img.imageHint,
      category: 'Objects', // Default category for placeholders
      description: 'A placeholder image description.',
      suggestions: [
        'Improve lighting to make the subject clearer.',
        'Ensure the main subject is in sharp focus.',
        'Try a different angle to capture more details.',
      ],
      timestamp: new Date(Date.now() - index * 3600000).toISOString(),
    }));
    setHistory(placeholderHistory);
  }, []);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    setResult(null);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleClassification = () => {
    if (!imageFile || !imagePreview) return;

    startTransition(async () => {
      try {
        const resultData = await getClassification(imagePreview);
        setResult(resultData);

        const newHistoryItem: ClassificationHistoryItem = {
          id: `hist-${Date.now()}`,
          imageUrl: imagePreview,
          imageHint: 'user uploaded image',
          ...resultData,
          timestamp: new Date().toISOString(),
        };
        setHistory(prev => [newHistoryItem, ...prev]);
      } catch (error) {
        console.error('Classification failed:', error);
        toast({
          variant: 'destructive',
          title: 'Classification Failed',
          description: (error as Error).message || 'There was an error processing your image. Please try again.',
        });
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardContent className="p-6">
              <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                <ImageUploader
                  onImageChange={handleImageChange}
                  imagePreview={imagePreview}
                  onClassify={handleClassification}
                  isClassifying={isPending}
                />
                <ClassificationResult isLoading={isPending} result={result} />
              </div>
            </CardContent>
          </Card>

          <Separator />

          <History history={history} />
        </div>
      </main>
      <footer className="text-center p-4 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AI Image Sensei. All rights reserved.</p>
      </footer>
    </div>
  );
}
