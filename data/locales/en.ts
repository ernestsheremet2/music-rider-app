export const enTranslations = {
  common: {
    downloadPdf: 'Download PDF',
    save: 'Save',
    next: 'Next',
    create: 'Create',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    update: 'Update',
    error: 'Error',

    noElements: 'No elements',
    noTitle: 'No title',
    items: 'pcs.',
    comingSoon: 'Coming soon',
  },

  // ERROR BOUNDARY
  errorBoundary: {
    somethingWentWrong: 'Something went wrong',
    tryAgain: 'Try Again',
    goToHome: 'Go to Home',
    closeModal: 'Close Modal',
    resetApp: 'Reset App',
    errorDescription: 'We are sorry, but something unexpected happened. Please try again or go back to the home page.',
    modalErrorDescription: 'Something went wrong while loading this modal. Please try again.',
  },

  // APP UPDATE
  update: {
    newVersionAvailable: 'New app version available!',
    offlineNotice: 'You are currently offline. The app will update when you reconnect.',
  },

  // FORM VALIDATION
  form: {
    required: 'This field is required',
    maxCharacters: 'Maximum {{count}} characters allowed',
    bandNamePlaceholder: 'Enter your band name...',
  },

  // IMAGE/LOGO
  image: {
    uploading: 'Uploading...',
    noLogo: 'No Logo',
    addLogo: 'Add Logo',
    delete: 'Delete',
    pleaseSelectImageFile: 'Please select an image file',
    fileSizeTooLarge: 'File size must be less than 5MB',
  },

  // RIDER TITLES
  home: 'Home',
  techRiderHead: 'Technical rider & stageplan',
  allNeeds: 'All needs',
  monitorLines: 'Monitor lines',
  microphones: 'Microphones',
  backline: 'Back Line',
  drumKit: 'Drumkit',
  paSystem: 'P.A.System',
  paSystemFoh: 'P.A.System / FOH',
  foh: 'FOH',
  extras: 'Extras',
  contacts: 'Contacts',
  comment: 'Comment',
  stagePlan: 'Stage plan',
  inputList: 'Input list',
  other: 'Other',

  // TABS
  info: 'Information',
  export: 'Export',
  settings: 'Settings',
  group: 'Group',
  instruments: 'Instruments',
  monitors: 'Monitors',
  aboutProgram: 'About program',
  help: 'Help',
  donate: 'Donate',

  // MODALS
  editMember: 'Edit member',
  createNewInstrument: 'Create a new instrument',
  editInstrument: 'Edit instrument',
  editMonitorLine: 'Monitor line',

  // GROUP PAGE
  groupName: 'Group name',
  groupParticipants: 'Group participants',
  musicians: 'Musicians',

  // INSTRUMENTS PAGE
  hideInactiveInstruments: 'Hide inactive instruments',
  hideUnassignedInstruments: 'Hide unassigned instruments',

  // MONITOR PAGE
  emptyLine: 'Empty line',

  // RIDER PAGE
  monitorsCaption: 'We will use a {{count}} way monitor mix',
  soundEngineer: 'Sound engineer',
  manager: 'Manager',

  // FOH PAGE
  mixerConsole: 'Mixer console',
  needIpad: 'Do you need tablet with mixer software?',

  // SETTINGS PAGE
  darkTheme: 'Dark theme',
  easyMode: 'Easy mode',
  choicePreset: 'Choice preset',
  choiceLanguage: 'Choice language',
  russian: 'Russian',
  english: 'English',
  resetApplication: 'Reset application',

  // EDIT INSTRUMENT MODAL
  musician: 'Musician',
  equipment: 'Equipment',
  soundSource: 'Sound source',
  stands: 'Stands',
  watchAnalog: 'Watch analogue',
  optimizeView: 'Optimize view',
  active: 'Active',
  selectEquipment: 'Select equipment',
  selectInstruments: 'Select instruments',
  customInstrumentName: 'Custom instrument name',


  // EDIT PARTICIPANT MODAL
  nameNick: 'Name / Nickname',
  phone: 'Phone',
  email: 'Email',
  role: 'Role',
  instrument: 'Instrument',

  // EDIT MONITOR LINE
  customMonitorLineName: 'Custom monitor line name',

  defaultPASystemDescription: [
    'The PA system should be capable of producing a clear continuous 110DbA at the FOH mixer and be capable of providing good, clear coverage of the venue.',
    '',
    'Suggested minimum Power:',
    '- 2x6 kW for Venue capacities up to 800 People',
    '- 2x10 kW for 800 to 1200 People V-Dosc',
    '- EAW, Meyer, EV, JBL preferred',
  ] satisfies string[], // need for type
} as const;
