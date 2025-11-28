import { TranslationStructure } from '@/types/localization';

export const ruTranslations: TranslationStructure = {
  common: {
    downloadPdf: 'Скачать PDF',
    save: 'Сохранить',
    next: 'Далее',
    create: 'Создать',
    cancel: 'Отменить',
    delete: 'Удалить',
    edit: 'Редактировать',
    update: 'Обновить',
    error: 'Ошибка',

    noElements: 'Нет элементов',
    noTitle: 'Нет названия',
    items: 'шт.',
    comingSoon: 'Скоро-скоро...',
  },

  // ERROR BOUNDARY
  errorBoundary: {
    somethingWentWrong: 'Что-то пошло не так',
    tryAgain: 'Попробовать снова',
    goToHome: 'На главную',
    closeModal: 'Закрыть модальное окно',
    resetApp: 'Сбросить приложение',
    errorDescription: 'Извините, но произошла неожиданная ошибка. Пожалуйста, попробуйте еще раз или вернитесь на главную страницу.',
    modalErrorDescription: 'Произошла ошибка при загрузке этого модального окна. Пожалуйста, попробуйте еще раз.',
  },

  // APP UPDATE
  update: {
    newVersionAvailable: 'Доступна новая версия приложения!',
    offlineNotice: 'Вы сейчас не в сети. Приложение обновится при подключении к интернету.',
  },

  // FORM VALIDATION
  form: {
    required: 'Это поле обязательно',
    maxCharacters: 'Максимум {{count}} символов',
    bandNamePlaceholder: 'Введите название группы...',
  },

  // IMAGE/LOGO
  image: {
    uploading: 'Загрузка...',
    noLogo: 'Нет логотипа',
    addLogo: 'Добавьте логотип',
    delete: 'Удалить',
    pleaseSelectImageFile: 'Пожалуйста, выберите файл изображения',
    fileSizeTooLarge: 'Размер файла должен быть меньше 5MB',
  },

  // RIDER TITLES
  home: 'Главная',
  techRiderHead: 'Технический райдер и план сцены',
  allNeeds: 'Все, что нужно',
  monitorLines: 'Мониторные линии',
  microphones: 'Микрофоны',
  backline: 'Оборудование сцены',
  drumKit: 'Ударная установка',
  paSystem: 'Аудио система',
  paSystemFoh: 'Аудио система / Пульт',
  foh: 'Микшерная консоль в зале',
  extras: 'Дополнительно',
  contacts: 'Контакты',
  comment: 'Комментарий',
  stagePlan: 'Планы сцены',
  inputList: 'Input list',
  other: 'Остальное',

  // TABS
  info: 'Информация',
  export: 'Экспорт',
  settings: 'Настройки',
  group: 'Группа',
  instruments: 'Инструменты',
  monitors: 'Мониторы',
  aboutProgram: 'О программе',
  help: 'Помощь',
  donate: 'Донаты',

  // MODALS
  editMember: 'Редактировать участника',
  createNewInstrument: 'Создать новый инструмент',
  editInstrument: 'Редактировать инструмент',
  editMonitorLine: 'Мониторная линия',

  // GROUP PAGE
  groupName: 'Название группы',
  groupParticipants: 'Участники группы',
  musicians: 'Музыканты',

  // INSTRUMENTS PAGE
  hideInactiveInstruments: 'Скрывать неактивные инструменты',
  hideUnassignedInstruments: 'Скрывать неназначенные инструменты',

  // MONITOR PAGE
  emptyLine: 'Пустая линия',

  // RIDER PAGE
  monitorsCaption: 'Мы используем {{count}} мониторных миксов',
  soundEngineer: 'Звукорежиссер',
  manager: 'Менеджер',

  // FOH PAGE
  mixerConsole: 'Микшерная консоль',
  needIpad: 'Нужен планшет для управления цифровой консолью?',

  // SETTINGS PAGE
  darkTheme: 'Темная тема',
  easyMode: 'Подсказки',
  choicePreset: 'Выбор пресета',
  choiceLanguage: 'Выбор языка',
  russian: 'Русский',
  english: 'Английски',
  resetApplication: 'Сброс настроек',

  // EDIT INSTRUMENT MODAL
  musician: 'Музыкант',
  equipment: 'Оборудование',
  soundSource: 'Источник звука',
  stands: 'Стойки',
  watchAnalog: 'Рассматривать аналогичные',
  optimizeView: 'Оптимизировать вид',
  active: 'Активный',
  selectEquipment: 'Выбор оборудования',
  selectInstruments: 'Выберите инструменты',
  customInstrumentName: 'Своё имя инструмента',

  // EDIT PARTICIPANT MODAL
  nameNick: 'Имя / Ник',
  phone: 'Телефон',
  email: 'Электронная почта',
  role: 'Роль',
  instrument: 'Инструмент',

  // EDIT MONITOR LINE
  customMonitorLineName: 'Свое имя мониторной линии',

  defaultPASystemDescription: [
    'Звуковое давление в районе микшерного пульта должно составлять не менее 110дБ. Звуковая система должна обеспечивать хорошее покрытие помещения.',
    '',
    'Параметры мощности:',
    '- 2x6 кВт для площадок вместимостью до 800 человек',
    '- 2x10 кВт для площадок вместимостью от 800 до 1200 человек',
    '- Предпочтительны V-Dosc, EAW, Meyer, EV, JBL',
  ]
};
