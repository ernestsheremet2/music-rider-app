const counters: Record<string, number> = {};

export const useCountRender = (componentName: string) => {
  if (componentName in counters) {
    counters[componentName]++;
  } else {
    counters[componentName] = 1;
  }
  console.log(`${componentName} rendered ${counters[componentName]} times`);
};
