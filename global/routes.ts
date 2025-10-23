import { type Route } from 'nextjs-routes';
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

export type FileSystemRoutes = Route['pathname'];

export const AppPaths = {
  main: {},
  riders: {
    titleTransKey: '',
    children: {
      group: {
        titleTransKey: 'group.title',
      },
      instruments: {
        titleTransKey: 'instruments.title',
      },
      monitors: {
        titleTransKey: 'monitors.title',
      },
      ['stage-plan']: {
        titleTransKey: 'stagePlan.title',
      },
      ['pa-system-foh']: {
        titleTransKey: 'paSystemFoh.title',
      },
    },
  },
  productDetail: (id: string) => `/product/${id}`,
} as const satisfies Paths;

export type AppRoute = `/${RoutesTypes<Omit<typeof AppPaths, 'main'>>}/`;
export type RiderRoutesKey = RoutesTypes<typeof AppPaths.riders.children>;

export const p = (path: AppRoute): AppRoute => path;

// throw new Error(`Invalid route: ${route}`);

export const getRiderPath = (path: RiderRoutesKey): AppRoute => `/riders/${path}/`;
