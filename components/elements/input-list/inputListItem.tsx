import React, { FC } from 'react';
import { cn } from '@/lib/utils';

export interface InputListDataItem {
  channel: number | string;
  label: string;
  micType: string; // temporary
  stand: string;
}

interface InputListItemProps extends InputListDataItem {
  backgroundColor?: string;
  className?: string;
}

export const InputListItem: FC<InputListItemProps> = ({
  channel,
  label,
  micType,
  stand,
  backgroundColor,
  className,
}) => (
  <div className={cn('flex items-center gap-3 h-10 px-3', className)} style={{ backgroundColor }}>
    <div className="min-w-7 flex items-center justify-center text-center">{channel}</div>
    <div className="w-full truncate">{label}</div>
    <div className="w-full truncate">{micType}</div>
    <div className="min-w-25 truncate">{stand}</div>
  </div>
);
