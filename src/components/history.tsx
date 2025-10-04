'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CategoryIcon } from './icons';
import { Clock, History as HistoryIcon } from 'lucide-react';
import type { ClassificationHistoryItem } from '@/lib/types';

type HistoryProps = {
  history: ClassificationHistoryItem[];
};

function HistoryItem({ item }: { item: ClassificationHistoryItem }) {
  const [formattedTimestamp, setFormattedTimestamp] = useState('');

  useEffect(() => {
    // Format the date only on the client-side
    setFormattedTimestamp(new Date(item.timestamp).toLocaleString());
  }, [item.timestamp]);

  return (
    <Link href={{ pathname: `/history/${item.id}`, query: { item: JSON.stringify(item) } }} className="block">
      <Card className="overflow-hidden group transition-all hover:shadow-lg">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            <Image
              src={item.imageUrl}
              alt="Classified image"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              className="transition-transform group-hover:scale-105"
              data-ai-hint={item.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <Badge variant="secondary">
            <CategoryIcon category={item.category} className="mr-2 h-4 w-4" />
            {item.category}
          </Badge>
        </CardContent>
        <CardFooter className="p-4 pt-0 text-xs text-muted-foreground flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3 w-3" />
            <span>{formattedTimestamp || '...'}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}


export function History({ history }: HistoryProps) {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl font-headline font-semibold hover:no-underline">
          <div className="flex items-center gap-2">
            <HistoryIcon className="h-6 w-6" />
            Classification History
          </div>
        </AccordionTrigger>
        <AccordionContent>
          {history.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <p>No classifications yet. Upload an image to start your history.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 pt-4">
              {history.map((item) => (
                <HistoryItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
