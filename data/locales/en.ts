// English translations for Music Rider App
// Generated from JSON file - maintains type safety with IntelliSense support

export const enTranslations = {
  navigation: {
    group: 'Group',
    instruments: 'Instruments',
    monitors: 'Monitors',
    stagePlan: 'Stage Plan',
    paSystemFoh: 'PA System/FOH',
  },
  common: {
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    add: 'Add',
    search: 'Search',
    filter: 'Filter',
    clear: 'Clear',
    submit: 'Submit',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    home: 'Home',
  },
} as const;

type AllValuesAsString<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends object
      ? // ? AllValuesAsString<T[K]>
        {
          [Key in keyof T[K]]: string;
        }
      : never;
};

export type TranslationStructure = AllValuesAsString<typeof enTranslations>;
