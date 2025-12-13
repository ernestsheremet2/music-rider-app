import { AppPaths } from '@/global/routes';
import { PathProps } from '@/types/route-types';
import { ModalNames, ModalParams } from '@/components/modals/entity/type';

type Modals = {
  currentModalName?: ModalNames;
  params?: ModalParams;
  triggerClose: number;
};

export type ScreenType = 'desktop' | 'tablet' | 'mobile';

export const appSliceInitialStates = {
  appState: {
    lastUpdateCheck: null as string | null, // Date
    currentRiderId: undefined as string | undefined,
    // currentGroupId: undefined as string | undefined,
    //---------------
    setting: {
      pageInstrument: {
        hideNotActive: false as boolean,
        hideWithoutMusicians: false as boolean,
      },

    },
  },
  dynamicAppState: {
    currentPageProps: {
      ...AppPaths.main,
    } as PathProps,
    isOnline: true as boolean,
    screenType: null as ScreenType | null,
    modals: {
      triggerClose: 0,
    } as Modals | undefined, // move to separate controller
  }
} as const;
