'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Camera, Upload, Trash2, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

interface GroupLogoProps {
  logoUrl?: string;
  groupName?: string;
  onLogoChange?: (file: File | null) => void;
  onLogoRemove?: () => void;
  className?: string;
  editable?: boolean;
}

export function GroupLogo({
  logoUrl,
  groupName,
  onLogoChange,
  onLogoRemove,
  className,
  editable = true,
}: GroupLogoProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File | null) => {
    setUploadError(null);
    
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File size must be less than 5MB');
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
    <div className={cn('space-y-4', className)}>
      {/* Logo Display */}
      <Card
        className={cn(
          'relative overflow-hidden transition-all duration-200 flex items-center justify-center w-full aspect-video min-h-32',
          editable && 'cursor-pointer hover:ring-2 hover:ring-primary/20',
          dragOver && 'ring-2 ring-primary border-primary bg-primary/5'
        )}
        onDrop={editable ? handleDrop : undefined}
        onDragOver={editable ? handleDragOver : undefined}
        onDragLeave={editable ? handleDragLeave : undefined}
        onClick={editable ? handleUploadClick : undefined}
      >
        {logoUrl ? (
          <div className="relative w-full h-full flex items-center justify-center p-2">
            <Image
              src={logoUrl}
              alt={`${groupName || 'Group'} logo`}
              fill
              className="object-contain rounded"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              onError={(e) => {
                // Handle broken image
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        ) : (
          // Empty State
          <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-lg bg-muted/10 transition-colors">
            {isUploading ? (
              <div className="flex flex-col items-center space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
                <span className="text-xs text-muted-foreground">Uploading...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="relative">
                  <Music className="h-8 w-8 text-muted-foreground/50" />
                  {editable && (
                    <Camera className="h-4 w-4 text-primary absolute -bottom-1 -right-1 bg-background rounded-full p-0.5" />
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    {editable ? 'Add Logo' : 'No Logo'}
                  </p>
                  {editable && (
                    <p className="text-xs text-muted-foreground/70">
                      Drop image or click
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Upload Overlay for existing logo */}
        {logoUrl && editable && (
          <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
            <Camera className="h-6 w-6 text-white drop-shadow-lg" />
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      {editable && (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleUploadClick}
            disabled={isUploading}
            className="flex-1"
          >
            <Upload className="h-4 w-4" />
            {logoUrl ? 'Change' : 'Upload'} Logo
          </Button>

          {logoUrl && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRemove}
              disabled={isUploading}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}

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
