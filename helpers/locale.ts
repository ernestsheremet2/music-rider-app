import { LocaleText } from 'src/data/types';
import store from 'src/redux/store/store';

export const locale = <T>(text: LocaleText<T>): T | undefined => {
  const { language } = store.getState().appState;
  if (!text) return undefined;

  const index = language === 'ru' ? 1 : 0;

  return text.at(index) || text.filter(v => !!v).at(0);
};
