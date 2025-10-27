'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Edit2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useI18n } from '@/hooks/useI18n';
import { TypographyH3 } from '@/components/ui/typography';

interface GroupNameFieldProps {
  value?: string;
  onValueChange: (value: string) => void;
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
  const [showPlaceholder, setShowPlaceholder] = useState(!value);

  const [error, setError] = useState<string | null>(null);

  const handleSave = (value: string) => {
    const trimmedValue = value.trim();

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
    onValueChange(trimmedValue);
    setShowPlaceholder(!trimmedValue);
  };

  return (
    <>
      <div className={cn('flex flex-col gap-2', className)}>
        <div className={'group flex items-center gap-2 relative'}>
          <div
            className={cn(
              'flex-1 py-2 px-3 -ml-3 rounded-md cursor-pointer transition-colors min-h-11 flex flex-col gap-2',
              !disabled && 'hover:bg-muted/50',
              showPlaceholder && 'text-muted-foreground italic',
              !value && !placeholder && 'text-muted-foreground',
            )}
          >
            {showPlaceholder && (
              <span
                className={
                  'absolute bottom-1/2 translate-y-1/2 -z-1 text-muted-foreground font-normal text-lg'
                }
              >
                {placeholder}
              </span>
            )}

            <h3
              contentEditable
              suppressContentEditableWarning
              className="w-full scroll-m-20 text-2xl font-semibold tracking-tight"
              onFocus={() => setShowPlaceholder(false)}
              onBlur={e => handleSave((e.target as HTMLHeadingElement).innerText)}
              dangerouslySetInnerHTML={{ __html: value }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSave((e.target as HTMLHeadingElement).innerText);
                  (e.target as HTMLHeadingElement).blur();
                }
              }}
            />
          </div>
        </div>

        {!!error && <div className="text-xs text-destructive">{error}</div>}
      </div>
    </>
  );
}

export default GroupNameField;
