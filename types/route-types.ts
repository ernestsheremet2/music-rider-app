type DynamicRoute = (id: string) => string;

export type Paths = {
  [key: string]: { children?: Paths } | string | DynamicRoute;
};

export type RoutesTypes<T> = {
  [K in keyof T]: T[K] extends Record<'children', unknown>
    ? `${K & string}/${RoutesTypes<T[K]['children']>}`
    : T[K] extends DynamicRoute
      ? never
      : K & string;
}[keyof T];
