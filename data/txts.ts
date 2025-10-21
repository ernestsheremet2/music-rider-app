type LocaleText<T = string> = T[];

export const txts = {
  NO_ELEMENTS: ['No elements', 'Нет элементов'],

  // RIDER TITLES
  TECH_RIDER_HEAD: ['Technical rider & stageplan', 'Технический райдер и план сцены'],
  ALL_NEEDS: ['All needs', 'Все, что нужно'],
  P_A_SYSTEM: ['P.A.System', 'Аудио система и пульт'],
  MONITOR_LINES: ['Monitor lines', 'Мониторные линии'],
  MICROPHONES: ['Microphones', 'Микрофоны'],
  BACKLINE: ['Back Line', 'Оборудование сцены'],
  DRUM_KIT: ['Drumkit', 'Ударная установка'],
  FOH: ['FOH', 'Микшерная консоль в зале'],
  EXTRAS: ['Extras', 'Дополнительно'],
  CONTACTS: ['Contacts', 'Контакты'],
  COMMENT: ['Comment', 'Комментарий'],
  STAGE_PLAN: ['Stage plan', 'Планы сцены'],
  INPUT_LIST: ['Input list', 'Input list'],
  OTHER: ['Other', 'Остальное'],

  // OTHER
  ITEMS: ['pcs.', 'шт.'],

  // INTERFACE
  DOWNLOAD_PDF: ['Download PDF', 'Скачать PDF'],
  SAVE: ['Save', 'Сохранить'],
  NEXT: ['Next', 'Далее'],
  CREATE: ['Create', 'Создать'],
  CANCEL: ['Cancel', 'Отменить'],
  DELETE: ['Delete', 'Удалить'],
  ERROR: ['Error', 'Ошибка'],

  COMING_SOON: ['Coming soon', 'Скоро-скоро...'],

  // TABS
  INFO: ['Information', 'Информация'],
  EXPORT: ['Export', 'Экспорт'],
  SETTINGS: ['Settings', 'Настройки'],
  GROUP: ['Group', 'Группа'],
  INSTRUMENTS: ['Instruments', 'Инструменты'],
  MONITORS: ['Monitors', 'Мониторы'],
  // STAGE_PLAN: ['Stage plan', 'План сцены'],
  // MUSIC_RIDER: ['Music rider', 'Музыкальный райдер'],
  // ALL_NEEDS: ['All Needs', 'Все, что нужно'],
  ABOUT_PROGRAM: ['About program', 'О программе'],
  HELP: ['Help', 'Помощь'],
  DONATE: ['Donate', 'Донаты'],

  // MODALS
  EDIT_MEMBER: ['Edit member', 'Редактировать участника'],
  CREATE_NEW_INSTRUMENT: ['Create a new instrument', 'Создать новый инструмент'],
  EDIT_INSTRUMENT: ['Edit instrument', 'Редактировать инструмент'],
  EDIT_MONITOR_LINE: ['Monitor line', 'Мониторная линия'],

  // GROUP PAGE
  GROUP_NAME: ['Group name', 'Название группы'],
  GROUP_PARTICIPANTS: ['Group participants', 'Участники группы'],
  MUSICIANS: ['Musicians', 'Музыканты'],

  // INSTRUMENTS PAGE
  // INSTRUMENTS: ['Instruments', 'Инструменты'],
  HIDE_INACTIVE_INSTRUMENTS: ['Hide inactive instruments', 'Скрывать неактивные инструменты'],
  HIDE_UNASSIGNED_INSTRUMENTS: ['Hide unassigned instruments', 'Скрывать неназначенные инструменты'],

  // MONITOR PAGE
  EMPTY_LINE: ['Empty line', 'Пустая линия'],

  // RIDER PAGE
  MONITORS_CAPTION: [
    `We will use a {{count}} way monitor mix`,
    'Мы используем {{count}} мониторных миксов',
  ],
  SOUND_ENGINEER: ['Sound engineer', 'Звукорежиссер'],
  MANAGER: ['Manager', 'Менеджер'],

  // FOH PAGE
  MIXER_CONSOLE: ['Mixer console', 'Микшерная консоль'],
  NEED_IPAD: [
    'Do you need tablet with mixer software?',
    'Нужен планшет для управления цифровой консолью?',
  ],

  // SETTINGS PAGE
  DARK_THEME: ['Dark theme', 'Темная тема'],
  EASY_MODE: ['Easy mode', 'Подсказки'],
  CHOICE_PRESET: ['Choice preset', 'Выбор пресета'],
  CHOICE_LANGUAGE: ['Choice language', 'Выбор языка'],
  RUSSIAN: ['Russian', 'Русский'],
  ENGLISH: ['English', 'Английски'],
  RESET_APPLICATION: ['Reset application', 'Сброс настроек'],

  // EDIT INSTRUMENT MODAL
  MUSICIAN: ['Musician', 'Музыкант'],
  EQUIPMENT: ['Equipment', 'Оборудование'],
  SOUND_SOURCE: ['Sound source', 'Источник звука'],
  STANDS: ['Stands', 'Стойки'],
  // EXTRAS: ['Extras', 'Дополнительно'],
  WATCH_ANALOG: ['Watch analogue', 'Рассматривать аналогичные'],
  OPTIMIZE_VIEW: ['Optimize view', 'Оптимизировать вид'],
  ACTIVE: ['Active', 'Активный'],
  SELECT_EQUIPMENT: ['Select equipment', 'Выбор оборудования'],
  // COMMENT: ['Comment', 'Комментарий'],
  SELECT_INSTRUMENTS: ['Select instruments', 'Выберите инструменты'],
  CUSTOM_INSTRUMENT_NAME: ['Custom instrument name', 'Свой имя инструмента'],

  // EDIT PARTICIPANT MODAL
  NAME_NICK: ['Name / Nickname', 'Имя / Ник'],
  PHONE: ['Phone', 'Телефон'],
  EMAIL: ['Email', 'Электронная почта'],
  ROLE: ['Role', 'Роль'],
  INSTRUMENT: ['Instrument', 'Инструмент'],

  // EDIT MONITOR LINE
  CUSTOM_MONITOR_LINE_NAME: ['Custom monitor line name', 'Свое имя мониторной линии'],
} satisfies Record<string, LocaleText>;

export const defaultPASystemDescription: LocaleText<string[]> = [
  [
    'The PA system should be capable of producing a clear continuous 110DbA at the FOH mixer and be capable of providing good, clear coverage of the venue.',
    '',
    'Suggested minimum Power:',
    '- 2x6 kW for Venue capacities up to 800 People',
    '- 2x10 kW for 800 to 1200 People V-Dosc',
    '- EAW, Meyer, EV, JBL preferred',
  ],
  [
    'Звуковое давление в районе микшерного пульта должно составлять не менее 110дБ. Звуковая система должна обеспечивать хорошее покрытие помещения.',
    '',
    'Параметры мощности:',
    '- 2x6 кВт для площадок вместимостью до 800 человек',
    '- 2x10 кВт для площадок вместимостью от 800 до 1200 человек',
    '- Предпочтительны V-Dosc, EAW, Meyer, EV, JBL',
  ],
];
