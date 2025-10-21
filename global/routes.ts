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

import { type Route } from 'nextjs-routes';
import { KebabCase } from 'type-fest';

export type FileSystemRoutes = Route['pathname'];

type Path = {
  path: string;
  children?: Path[];
};

export const paths: Path[] = [
  {
    path: 'riders',
    children: [
      {
        path: 'group',
      },
      {
        path: 'instruments',
      },
      {
        path: 'monitors',
      },
      {
        path: 'stage-plan',
      },
      {
        path: 'pa-system-foh',
      },
    ],
  },
] as const;

type PathTwoRoute = {
  [key: string]:
    | { children: PathTwoRoute }
    | string
    | ((id: string) => string);
};

export const PathTwo = {
  riders: {
    children: {
      group: '',
      instruments: '',
      monitors: '',
      ['stage-plan']: '',
      ['pa-system-foh']: '',
    }
  },
  productDetail: (id: string) => (`/product/${id}`),
} as const satisfies PathTwoRoute;

type RoutesType<T> = {
  [K in keyof T]: T[K] extends string
    ? `${K & string}/`
    : T[K] extends Record<'children', unknown>
      ? `${K & string}/${RoutesType<T[K]['children']>}`
      : never;
}[keyof T];

type ActualRoutes = `/${RoutesType<typeof PathTwo>}`;

export const p = (path: ActualRoutes): ActualRoutes => path;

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

type RiderPathKeys = Exclude<keyof typeof AppPaths.rider, 'path'>;

// throw new Error(`Invalid route: ${route}`);

export const getRiderPath = (key: RiderPathKeys): FileSystemRoutes =>
  AppPaths.rider.path + AppPaths.rider[key].path;
