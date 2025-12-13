import { TranslationKey } from '@/types/translation-keys';
import { AppRoute } from '@/global/routes';
import { ReactNode } from 'react';

export type NavigationTabItem = {
  labelTransKey: TranslationKey;
  path: AppRoute;
  icon: ReactNode;
};

export interface NavigationTabProps {
  tabs: NavigationTabItem[];
}
