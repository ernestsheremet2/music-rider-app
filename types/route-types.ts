import { TranslationKey } from '@/types/translation-keys';

type DynamicRoute = (id: string) => string;

export type PathProps = {
  titleTransKey?: TranslationKey;
};

export type PathPropsWithChildren = {
  children: Paths;
} & PathProps;

export type Paths = {
  [key: string]: PathProps | PathPropsWithChildren | DynamicRoute;
};

export type RoutesTypes<T> = {
  [K in keyof T]: T[K] extends PathPropsWithChildren
    ? K & string | `${K & string}/${RoutesTypes<T[K]['children']>}`
    : T[K] extends DynamicRoute
      ? never
      : K & string;
}[keyof T];
