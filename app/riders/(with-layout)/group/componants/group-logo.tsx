'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Camera, ImagePlus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useI18n } from '@/hooks/useI18n';
import { toast } from 'sonner';

interface GroupLogoProps {
  logoUrl?: string;
  onLogoChange?: (file: File | null) => void;
  onLogoRemove?: () => void;
  className?: string;
  editable?: boolean;
}

export function GroupLogo({
  logoUrl,
  onLogoChange,
  onLogoRemove,
  className,
  editable = true,
}: GroupLogoProps) {
  const { t } = useI18n();
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File | null) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error(t('image.pleaseSelectImageFile'));
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error(t('image.fileSizeTooLarge'));
      return;
    }

    setIsUploading(true);

    // Simulate upload delay
    setTimeout(() => {
      onLogoChange?.(file);
      setIsUploading(false);
    }, 500);
  };

  //

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleFileSelect(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    onLogoRemove?.();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={className}>
      <div
        className={cn(
          'relative transition-all duration-200 flex items-center justify-center w-full',
          logoUrl ? 'h-auto' : 'h-32 min-h-32',
          !logoUrl && editable && 'cursor-pointer',
          dragOver && 'ring-2 ring-primary border-primary bg-primary/5',
        )}
        {...(!logoUrl && editable
          ? {
              onDrop: handleDrop,
              onDragOver: handleDragOver,
              onDragLeave: handleDragLeave,
            }
          : {})}
      >
        {logoUrl ? (
          <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
            <PopoverTrigger asChild>
              <div
                className="relative w-full cursor-pointer"
                onClick={e => {
                  if (editable) {
                    e.stopPropagation();
                    setIsPopoverOpen(true);
                  }
                }}
              >
                <Image
                  src={logoUrl}
                  alt={`Logo`}
                  width={800}
                  height={600}
                  className="object-contain mx-auto"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onError={e => {
                    // Handle broken image
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </PopoverTrigger>

            {editable && (
              <PopoverContent className="w-auto p-2" side="bottom" align="center">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      handleUploadClick();
                      setIsPopoverOpen(false);
                    }}
                    className="flex items-center gap-2"
                  >
                    <Pencil className="h-4 w-4" />
                    {t('image.update')}
                  </Button>

                  <Button
                    variant={'destructive'}
                    size="sm"
                    onClick={() => {
                      handleRemove();
                      setIsPopoverOpen(false);
                    }}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    {t('image.delete')}
                  </Button>
                </div>
              </PopoverContent>
            )}
          </Popover>
        ) : (
          // Empty State
          <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-primary/25 rounded-lg transition-colors">
            {isUploading ? (
              <div className="flex flex-col items-center space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
                <span className="text-xs text-muted-foreground">{t('image.uploading')}</span>
              </div>
            ) : (
              <div
                className="flex flex-col items-center space-y-2 text-center"
                onClick={editable ? handleUploadClick : undefined}
              >
                <div className="relative">
                  {editable && (
                    <ImagePlus className="h-8 w-8 text-primary bg-background rounded-full p-0.5" />
                  )}
                </div>
                <div className="space-y-1">
                  {editable ? (
                    <p className="text-xs text-muted-foreground/70">{t('image.addLogo')}</p>
                  ) : (
                    <p className="text-xs font-medium text-muted-foreground">{t('image.noLogo')}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}

export default GroupLogo;
