export type ConstObjectToType<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends string[]
      ? string[]
      : T[K] extends Record<string, string | object>
        ? ConstObjectToType<T[K]>
        : never;
};
