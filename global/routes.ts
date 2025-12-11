import { Paths, RoutesTypes } from '@/types/route-types';

// export const ROUTE_METADATA = {
//   [RIDER_ROUTES.GROUP]: {
//     title: 'Group Information',
//     description: 'Band members, contacts, and group requirements',
//     breadcrumb: 'Group',
//   },
//   [RIDER_ROUTES.INSTRUMENTS]: {
//     title: 'Instruments & Equipment',
//     description: 'Input list, backline, and technical specifications',
//     breadcrumb: 'Instruments',
//   },
//   [RIDER_ROUTES.MONITORS]: {
//     title: 'Monitor Setup',
//     description: 'Stage monitoring requirements and configurations',
//     breadcrumb: 'Monitors',
//   },
//   [RIDER_ROUTES.STAGE_PLAN]: {
//     title: 'Stage Plan',
//     description: 'Stage layout, positions, and technical requirements',
//     breadcrumb: 'Stage Plan',
//   },
//   [RIDER_ROUTES.PA_SYSTEM_FOH]: {
//     title: 'PA System & FOH',
//     description: 'Front of house and PA system requirements',
//     breadcrumb: 'PA System/FOH',
//   },
// } as const;

export const AppPaths = {
  main: {
    titleTransKey: 'home',
  },
  riders: {
    titleTransKey: 'techRiderHead',
    children: {
      group: {
        titleTransKey: 'group',
      },
      instruments: {
        titleTransKey: 'instruments',
      },
      monitors: {
        titleTransKey: 'monitors',
      },
      ['stage-plan']: {
        titleTransKey: 'stagePlan',
      },
      ['pa-system-foh']: {
        titleTransKey: 'paSystemFoh',
      },
      export: {
        children: {
          document: {
            titleTransKey: 'export',
          },
          ['equipment-list']: {
            titleTransKey: 'allNeeds',
          },
        },
      },
    },
  },
  common: {
    children: {
      settings: {
        titleTransKey: 'settings',
      },
      about: {
        titleTransKey: 'aboutProgram',
      },
      help: {
        titleTransKey: 'help',
      },
      donate: {
        titleTransKey: 'donate',
      },
    },
  },
  products: (id: string) => `/product/${id}`,
} as const satisfies Paths;

export type AppRoute = `/${RoutesTypes<Omit<typeof AppPaths, 'main'>>}/`;
export type RiderRoutesKey = RoutesTypes<typeof AppPaths.riders.children>;

export const p = (path: AppRoute): AppRoute => path;

// throw new Error(`Invalid route: ${route}`);

export const getRiderPath = (path: RiderRoutesKey): AppRoute => `/riders/${path}/`;
