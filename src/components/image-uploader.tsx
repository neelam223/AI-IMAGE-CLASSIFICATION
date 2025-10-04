'use client';

import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { UploadCloud, X, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type ImageUploaderProps = {
  onImageChange: (file: File | null) => void;
  imagePreview: string | null;
  onClassify: () => void;
  isClassifying: boolean;
};

export function ImageUploader({ onImageChange, imagePreview, onClassify, isClassifying }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      onImageChange(files[0]);
    }
  };

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // This is necessary to allow dropping
  };
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const clearImage = () => {
    onImageChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        className={cn(
          'relative aspect-video w-full rounded-lg border-2 border-dashed flex items-center justify-center transition-colors duration-300',
          isDragging ? 'border-primary bg-primary/10' : 'border-border',
          imagePreview ? 'border-solid' : 'border-dashed'
        )}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {imagePreview ? (
          <>
            <Image src={imagePreview} alt="Image preview" fill style={{ objectFit: 'contain' }} className="rounded-lg p-1" />
            <Button
              variant="destructive"
              size="icon"
              className="absolute -top-3 -right-3 rounded-full h-8 w-8 shadow-md"
              onClick={clearImage}
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-center text-muted-foreground p-4">
            <UploadCloud className="h-10 w-10" />
            <p className="font-semibold">Drag & drop an image here</p>
            <p className="text-sm">or</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Browse Files
            </Button>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files)}
        />
      </div>
      <Button
        onClick={onClassify}
        disabled={!imagePreview || isClassifying}
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        size="lg"
      >
        {isClassifying ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current mr-2"></div>
            Analyzing...
          </>
        ) : (
          <><ImageIcon className="mr-2 h-5 w-5" /> Classify Image</>
        )}
      </Button>
    </div>
  );
}
