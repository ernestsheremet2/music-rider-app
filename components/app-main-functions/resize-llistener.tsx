'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getScreenType } from '@/redux/selectors/dynamic-app-state-selectors';
import { setScreenType } from '@/redux/slices/dynamic-app-state-slice';
import { ScreenType } from '@/redux/slices/initial-states';
import { MOBILE_BREAKPOINT, TABLET_BREAKPOINT } from '@/global/consts';

// TODO rewrite with window.matchMedia
const ResizeListener = () => {
  const dispatch = useDispatch();
  const screenType = useSelector(getScreenType);

  useEffect(() => {
    const updateSize = () => {
      const newScreenType: ScreenType =
        window.innerWidth < MOBILE_BREAKPOINT ? 'mobile' : window.innerWidth > TABLET_BREAKPOINT ? 'desktop' : 'tablet';

      if (screenType !== newScreenType) {
        dispatch(setScreenType(newScreenType));
      }

      // update vh for mobile browsers
      // const vh = window.innerHeight * 0.01;
      // document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [screenType]);

  return <></>;
};

export default ResizeListener;
