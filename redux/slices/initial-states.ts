import { AppPaths } from '@/global/routes';
import { PathProps } from '@/types/route-types';
import { ModalNames } from '@/data/modal-names';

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
      modals: { // move to separate controller
        openedModalName: undefined as ModalNames | undefined,
        params: undefined as object | undefined,
        // [InstrumentChainTabsRoutes.EDIT_INSTR_CHAIN]: {
        //   isOptimizedView: false,
        // },
      },
    },
  },
} as const;
