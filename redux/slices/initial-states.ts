import { AppPaths } from '@/global/routes';
import { PathProps } from '@/types/route-types';
import { ModalNames, ModalParams } from '@/components/modals/entity/type';

type Modals = {
  currentModalName?: ModalNames;
  params?: ModalParams;
  triggerClose: number;
};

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
      pageInstrument: {
        hideNotActive: false as boolean,
        hideWithoutMusicians: false as boolean,
      },
      modals: {
        triggerClose: 0,
      } as Modals | undefined, // move to separate controller
    },
  },
} as const;
