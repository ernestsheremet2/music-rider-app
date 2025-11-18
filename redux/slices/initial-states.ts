import { AppPaths } from '@/global/routes';
import { PathProps } from '@/types/route-types';

export const appSliceInitialStates = {
  appState: {
    currentPageProps: {
      ...AppPaths.main,
    } as PathProps,
    // currentGroupId: undefined as string | undefined,
    currentRiderId: undefined as string | undefined,

    isOnline: true as boolean,
    lastUpdateCheck: null as string | null, // Date
    //---------------
    setting: {
      screens: {
        // [InfoRoutes.INSTRUMENTS]: {
        //   hideNotActive: true as boolean,
        //   hideWithoutMusicians: false as boolean,
        // },
      },
      modals: {
        openedModalName: '',
        // [InstrumentChainTabsRoutes.EDIT_INSTR_CHAIN]: {
        //   isOptimizedView: false,
        // },
      },
    },
  },
} as const;
