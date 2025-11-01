import { DependencyList, EffectCallback, useEffect, useRef } from 'react';

export const useEffectNotFirstRender = (effect: EffectCallback, dep: DependencyList) => {
  const isMounted = useRef(false);

  useEffect(() => {
    const validate = () => (isMounted.current ? effect() : (isMounted.current = true));
    validate();
    // timer for strict mode
    // const timer = setTimeout(validate, 1);
    // return () => clearTimeout(timer);
  }, dep);
};
