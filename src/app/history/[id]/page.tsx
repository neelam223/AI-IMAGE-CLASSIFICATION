'use client';

import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { AppHeader } from '@/components/header';
import { ClassificationResult } from '@/components/classification-result';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import type { ClassificationHistoryItem } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function HistoryDetailContent() {
  const searchParams = useSearchParams();
  const itemString = searchParams.get('item');
  
  if (!itemString) {
    return (
       <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8">
        <p>Could not load history item.</p>
        <Button asChild variant="link" className="mt-4">
            <Link href="/">Go back home</Link>
        </Button>
      </div>
    );
  }

  const item: ClassificationHistoryItem = JSON.parse(itemString);

  return (
     <div className="max-w-4xl mx-auto space-y-8">
        <Button asChild variant="outline" className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <Card>
          <CardContent className="p-6">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                <div className="relative aspect-video w-full rounded-lg border">
                    <Image src={item.imageUrl} alt="Classified image" fill style={{ objectFit: 'contain' }} className="rounded-lg p-1" />
                </div>
                <ClassificationResult isLoading={false} result={{ category: item.category, description: item.description, suggestions: item.suggestions }} />
            </div>
          </CardContent>
        </Card>
      </div>
  );
}

function HistoryDetailSkeleton() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Skeleton className="h-10 w-36 mb-8" />
            <Card>
                <CardContent className="p-6">
                    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                        <Skeleton className="aspect-video w-full rounded-lg" />
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-1/3" />
                            <Skeleton className="h-8 w-1/2" />
                            <Skeleton className="h-6 w-1/4" />
                             <Skeleton className="h-10 w-full" />
                            <div className="space-y-2 p-4 border rounded-lg">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function HistoryDetailPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <Suspense fallback={<HistoryDetailSkeleton />}>
            <HistoryDetailContent />
        </Suspense>
      </main>
      <footer className="text-center p-4 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AI Image Sensei. All rights reserved.</p>
      </footer>
    </div>
  );
}
