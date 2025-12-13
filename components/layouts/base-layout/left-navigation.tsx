import React, { FC } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavigationTabProps } from '@/components/layouts/base-layout/type';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/hooks/use-i18n';
import { cn } from '@/lib/utils';

const LeftNavigation: FC<NavigationTabProps> = ({ tabs }) => {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <Card className="p-2 w-80">
      <nav className="space-y-1">
        {tabs.map((tab) => {
          const isActive = pathname === tab.path;

          return (
            <Button
              key={tab.path}
              asChild
              variant={isActive ? 'default' : 'ghost'}
              className={cn(
                'w-full justify-start gap-4 h-12 text-base',
                isActive && 'bg-primary text-primary-foreground hover:bg-primary/90'
              )}
            >
              <Link href={tab.path}>
                <span className="w-8 h-8 flex items-center justify-center *:!w-[20px] *:!h-[20px]">
                  {tab.icon}
                </span>
                <span className="truncate text-base font-medium">{t(tab.labelTransKey)}</span>
              </Link>
            </Button>
          );
        })}
      </nav>
    </Card>
  );
};

export default LeftNavigation;
