import { TranslationStructure } from '@/types/localization';

export const ruTranslations: TranslationStructure = {
  navigation: {
    group: "Группа",
    instruments: "Инструменты",
    monitors: "Мониторы",
    stagePlan: "План сцены",
    paSystemFoh: "Звук/FOH",
  },
  common: {
    loading: "Загрузка...",
    error: "Ошибка",
    success: "Успешно",
    cancel: "Отмена",
    save: "Сохранить",
    edit: "Редактировать",
    delete: "Удалить",
    add: "Добавить",
    search: "Поиск",
    filter: "Фильтр",
    clear: "Очистить",
    submit: "Отправить",
    close: "Закрыть",
    back: "Назад",
    next: "Далее",
    previous: "Предыдущий",
    home: "Главная",
  },
} as const;
