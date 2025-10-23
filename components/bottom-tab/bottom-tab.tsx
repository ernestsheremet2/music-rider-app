'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode, type FC } from 'react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { RouteLiteral } from 'nextjs-routes';
import { useI18n } from '@/hooks/useI18n';
import { TranslationKey } from '@/types/translation-keys';
import { AppRoute, FileSystemRoutes } from '@/global/routes';

export type TabItem = {
  labelTransKey: TranslationKey;
  path: AppRoute;
  icon: ReactNode;
};

interface BottomTabProps {
  tabs: TabItem[];
}

const BottomTab: FC<BottomTabProps> = ({ tabs }) => {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <div className="mob-container fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="relative bg-white/90 border border-gray-200/10 rounded-2xl p-2">
        <div className="flex justify-between items-center space-x-1">
          {tabs.map(tab => {
            const isActive = pathname === tab.path;

            return (
              <Link key={tab.path} href={tab.path} className="relative group">
                <Tooltip>
                  <TooltipTrigger>
                    <>
                      <div
                        className={`
                            relative flex flex-col items-center justify-center
                            px-3 py-2 rounded-xl min-w-[60px]
                            ${
                              isActive
                                ? 'text-white shadow-lg scale-105'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                            }
                          `}
                        style={
                          isActive
                            ? {
                                backgroundColor: '#07689f',
                                boxShadow: '0 10px 25px rgba(7, 104, 159, 0.25)',
                              }
                            : {}
                        }
                      >
                        <div>
                          <div className="w-6 h-6 flex items-center justify-center">{tab.icon}</div>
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
                  </TooltipTrigger>

                  {/*<TooltipContent>*/}
                  {/*  <p>{t(tab.labelTransKey)}</p>*/}
                  {/*</TooltipContent>*/}
                </Tooltip>
              </Link>
            );
          })}
        </div>

        {/* Floating shadow */}
        <div className="absolute inset-0 bg-gray-900/10 rounded-2xl blur-lg scale-95 -z-10" />
      </div>
    </div>
  );
};

export default BottomTab;
