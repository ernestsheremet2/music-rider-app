import React, { FC, JSX } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/avatar';
import Image from 'next/image';
import { Check, Image as ImageIcon, MoreHorizontal, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ListSectionItem } from '@/types/old_types';

interface ListItemProps {
  item: ListSectionItem;
  isSelected: boolean;
  onPress: () => void;
}

const ListItem: FC<ListItemProps> = ({
  item,
  isSelected,
  onPress,
}): JSX.Element => {
  const { t } = useI18n();

  return (
    // border-0 border-b border-border/50 rounded-none last:border-b-0
    <div
      className={cn(
        'flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors rounded-xl overflow-hidden',
        item.is_hidden && 'opacity-40',
      )}
      onClick={onPress}
    >
      <div className="flex items-center gap-3 flex-1">
        {/* Avatar or Image */}
        <div className="w-12 h-12 flex-shrink-0">
          {item.avatarUrl ? (
            <Avatar className="w-12 h-12">
              <Image
                src={item.avatarUrl}
                alt={item.title || ''}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </Avatar>
          ) : item.trumbUrl ? (
            <div className="w-12 h-12 rounded-md overflow-hidden bg-muted flex items-center justify-center">
              <Image
                src={item.trumbUrl}
                alt={item.title || ''}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-muted-foreground" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {item.title && (
            <h4 className="text-sm font-semibold text-foreground truncate">{item.title}</h4>
          )}
          {item.descr && <p className="text-sm text-muted-foreground truncate">{item.descr}</p>}
        </div>

        {/* Right text */}
        {item.rightText && (
          <div className="text-xs text-muted-foreground whitespace-nowrap">{item.rightText}</div>
        )}

        {/* Selection indicator */}
        {isSelected && <Check className="w-5 h-5 text-green-600 flex-shrink-0" />}
      </div>

      {/* Actions dropdown */}
      {/*<DropdownMenu>*/}
      {/*  <DropdownMenuTrigger asChild>*/}
      {/*    <Button*/}
      {/*      variant="ghost"*/}
      {/*      size="sm"*/}
      {/*      className="h-8 w-8 p-0 ml-2"*/}
      {/*      onClick={e => {*/}
      {/*        e.stopPropagation();*/}
      {/*      }}*/}
      {/*    >*/}
      {/*      <MoreHorizontal className="w-4 h-4" />*/}
      {/*    </Button>*/}
      {/*  </DropdownMenuTrigger>*/}
      {/*  <DropdownMenuContent align="end">*/}
      {/*    <DropdownMenuItem*/}
      {/*      onClick={e => {*/}
      {/*        e.stopPropagation();*/}
      {/*        onMore();*/}
      {/*      }}*/}
      {/*    >*/}
      {/*      <MoreHorizontal className="w-4 h-4 mr-2" />*/}
      {/*      {t('common.edit')}*/}
      {/*    </DropdownMenuItem>*/}
      {/*    <DropdownMenuItem*/}
      {/*      onClick={e => {*/}
      {/*        e.stopPropagation();*/}
      {/*        onDelete();*/}
      {/*      }}*/}
      {/*      className="text-destructive focus:text-destructive"*/}
      {/*    >*/}
      {/*      <Trash2 className="w-4 h-4 mr-2" />*/}
      {/*      {t('common.delete')}*/}
      {/*    </DropdownMenuItem>*/}
      {/*  </DropdownMenuContent>*/}
      {/*</DropdownMenu>*/}
    </div>
  );
};

export default ListItem;
