'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Camera, Pencil, Trash2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { useI18n } from '@/hooks/useI18n';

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
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File | null) => {
    setUploadError(null);

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError(t('image.pleaseSelectImageFile'));
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError(t('image.fileSizeTooLarge'));
      return;
    }

    setIsUploading(true);

    // Simulate upload delay
    setTimeout(() => {
      onLogoChange?.(file);
      setIsUploading(false);
    }, 500);
  };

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
    setUploadError(null);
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
          editable && 'cursor-pointer',
          dragOver && 'ring-2 ring-primary border-primary bg-primary/5',
        )}
        {...(editable
          ? {
              onDrop: handleDrop,
              onDragOver: handleDragOver,
              onDragLeave: handleDragLeave,
              onClick: handleUploadClick,
            }
          : {})}
      >
        {logoUrl ? (
          <div className="relative w-full">
            <Image
              src={logoUrl}
              alt={`Logo`}
              // fill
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
        ) : (
          // Empty State
          <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-primary/25 rounded-lg transition-colors">
            {isUploading ? (
              <div className="flex flex-col items-center space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
                <span className="text-xs text-muted-foreground">{t('common.uploading')}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="relative">
                  {editable && (
                    <Camera className="h-8 w-8 text-primary bg-background rounded-full p-0.5" />
                  )}
                </div>
                <div className="space-y-1">
                  {editable ? (
                    <p className="text-xs text-muted-foreground/70">{t('image.dropLogoOrClick')}</p>
                  ) : (
                    <p className="text-xs font-medium text-muted-foreground">{t('image.noLogo')}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Hover Overlay for existing logo */}
        {logoUrl && editable && (
          <div className="absolute -inset-2 bg-black/0 hover:bg-black/30 transition-colors duration-200 flex items-center justify-center opacity-0 hover:opacity-100 rounded-md">
            <div className="flex items-center gap-3">
              <button
                onClick={e => {
                  e.stopPropagation();
                  handleUploadClick();
                }}
                className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors duration-200 text-primary cursor-pointer"
                title={t('image.changeLogo')}
              >
                <Pencil className="h-5 w-5" />
              </button>
              <button
                onClick={e => {
                  e.stopPropagation();
                  handleRemove();
                }}
                className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors duration-200 text-destructive cursor-pointer"
                title={t('image.deleteLogo')}
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {uploadError && (
        <Alert variant="destructive">
          <AlertDescription>{uploadError}</AlertDescription>
        </Alert>
      )}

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
