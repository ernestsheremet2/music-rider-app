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

import { RouteLiteral } from 'nextjs-routes';

export const AppPaths = {
  rider: {
    path: '/riders/',
    group: {
      path: 'group/',
    },
    instruments: {
      path: 'instruments/',
    },
    monitors: {
      path: 'monitors/',
    },
    stagePlan: {
      path: 'stage-plan/',
    },
    paSystemFoh: {
      path: 'pa-system-foh/',
    },
  },
  productDetail: (id: string) => ({ path: `/product/${id}` }),
} as const;

type RiderPathKeys = Exclude<keyof typeof AppPaths.rider, 'path'>

// throw new Error(`Invalid route: ${route}`);

export const getRiderPath = (key: RiderPathKeys): RouteLiteral => AppPaths.rider.path + AppPaths.rider[key].path;
