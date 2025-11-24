import { RefObject, useEffect } from 'react';

export const useClickOutSide = (DOM: RefObject<HTMLElement | null>, func: () => void) => {
  const handleClickOutside = (e: Event): void => {
    if (
      DOM &&
      typeof document !== 'undefined' &&
      document.activeElement === DOM.current &&
      !DOM.current?.contains(e.target as HTMLElement)
    ) {
        func();
        console.log(document.activeElement);
        console.log(DOM.current);
        console.log('here!');
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  });
};
