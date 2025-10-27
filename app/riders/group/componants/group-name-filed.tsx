'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Edit2, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useI18n } from '@/hooks/useI18n';
import { TypographyH1, TypographyH3 } from '@/components/ui/typography';

interface GroupNameFieldProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  maxLength?: number;
  disabled?: boolean;
  required?: boolean;
}

export function GroupNameField({
  value = '',
  onValueChange,
  placeholder,
  className,
  maxLength = 100,
  disabled = false,
  required = false,
}: GroupNameFieldProps) {
  const { t } = useI18n();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update editValue when value prop changes
  useEffect(() => {
    setEditValue(value);
  }, [value]);

  // Focus input when entering edit mode
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleStartEdit = () => {
    if (disabled) return;
    setIsEditing(true);
    setError(null);
  };

  const handleSave = () => {
    const trimmedValue = editValue.trim();

    // Validation
    if (required && !trimmedValue) {
      setError(t('common.error'));
      return;
    }

    if (trimmedValue.length > maxLength) {
      setError(`Maximum ${maxLength} characters allowed`);
      return;
    }

    setError(null);
    onValueChange?.(trimmedValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(value);
    setError(null);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  const displayValue = value || placeholder || t('common.noTitle');
  const showPlaceholder = !value && placeholder;

  return (
    <div className={cn('group relative', className)}>
      {!isEditing ? (
        // Display Mode
        <div className="flex items-center gap-2">
          <div
            className={cn(
              'flex-1 py-2 px-3 rounded-md cursor-pointer transition-colors min-h-[2.5rem] flex items-center',
              !disabled && 'hover:bg-muted/50',
              showPlaceholder && 'text-muted-foreground italic',
              !value && !placeholder && 'text-muted-foreground',
            )}
            onClick={handleStartEdit}
            role="button"
            tabIndex={disabled ? -1 : 0}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleStartEdit();
              }
            }}
          >
            {showPlaceholder ? (
              <span className={'text-muted-foreground font-normal text-lg'}>{placeholder}</span>
            ) : (
              <TypographyH3>{value}</TypographyH3>
            )}
          </div>

          {!disabled && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleStartEdit}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              title={t('common.edit')}
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      ) : (
        // Edit Mode
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Input
              ref={inputRef}
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder || t('groupName')}
              maxLength={maxLength}
              className={cn(
                'text-2xl font-bold',
                error && 'border-destructive focus-visible:ring-destructive',
              )}
            />
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSave}
                title={t('common.save')}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                title={t('common.cancel')}
                className="text-destructive/90 hover:text-destructive hover:bg-red-50"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Character count */}
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>
              {error ? (
                <span className="text-destructive">{error}</span>
              ) : (
                <span>Press Enter to save, Esc to cancel</span>
              )}
            </span>
            <span>
              {editValue.length}/{maxLength}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default GroupNameField;
