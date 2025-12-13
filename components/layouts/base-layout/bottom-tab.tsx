'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type FC } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { cn } from '@/lib/utils';
import { NavigationTabProps } from '@/components/layouts/base-layout/type';

const BottomTab: FC<NavigationTabProps> = ({ tabs }) => {
  const pathname = usePathname();
  const { t } = useI18n();

  // TODO: check if not selected tab - set to first

  return (
    <div
      className={'fixed bottom-0 w-full z-50 bg-gradient-to-t from-white via-white to-transparent'}
    >
      <div className="max-w-md min-w-[168px] w-fit mx-auto mb-4">
        <div className="relative bg-white/90 border border-gray-200/10 rounded-2xl p-2">
          <div className="flex justify-between gap-x-1 sm:gap-x-2">
            {tabs.map(tab => {
              const isActive = pathname === tab.path;

              return (
                <Link key={tab.path} href={tab.path} className="relative group">
                  <>
                    <div
                      className={cn(
                        ` relative flex flex-col items-center px-3 py-2 rounded-xl min-w-[60px] h-full`,
                        isActive
                          ? 'text-white shadow-lg scale-105'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800',
                      )}
                      style={
                        isActive
                          ? {
                              backgroundColor: '#07689f',
                              boxShadow: '0 10px 25px rgba(7, 104, 159, 0.25)',
                            }
                          : {}
                      }
                    >
                      <div className={'flex items-center flex-col'}>
                        <span className="w-6 h-6 flex items-center justify-center">{tab.icon}</span>

                        {/*<TypographyMicro className={'text-inherit'}>*/}
                        {/*  {t(tab.labelTransKey)}*/}
                        {/*</TypographyMicro>*/}
                      </div>
                    </div>

                    {/* Hover effect */}
                    {!isActive && (
                      <div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(7, 104, 159, 0.05), transparent)',
                        }}
                      />
                    )}
                  </>
                </Link>
              );
            })}
          </div>

          {/* Floating shadow */}
          <div className="absolute inset-0 bg-gray-900/10 rounded-2xl blur-lg scale-95 -z-10" />
        </div>
      </div>
    </div>
  );
};

export default BottomTab;
