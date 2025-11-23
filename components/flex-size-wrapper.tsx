import { FC, JSX, useEffect, useRef, useState } from 'react';

interface FlexSizeWrapperProps {
  children: JSX.Element | JSX.Element[];
  className?: string;
}

const FlexSizeWrapper: FC<FlexSizeWrapperProps> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [windowResized, setWindowResized] = useState(0);

  useEffect(() => {
    const resizeObserve = new ResizeObserver(entries => {
      entries.forEach(async entry => {
        const [newWidth, newHeight] = [
          entry.target.getBoundingClientRect().width,
          entry.target.getBoundingClientRect().height,
        ];

        console.log({ newWidth, newHeight });

        if (newWidth) setWidth(newWidth);
        if (newHeight) setHeight(newHeight);
      });
    });

    setTimeout(() => {
      if (ref.current) {
        resizeObserve.observe(ref.current);
      }
    }, 150); // wait for dom building

    return () => (ref.current ? resizeObserve.unobserve(ref.current) : undefined);
  }, [windowResized]);

  useEffect(() => {
    const triggerWindowResized = () => {
      setWindowResized(prev => prev + 1);

      setWidth(undefined);
      setHeight(undefined);
    };

    window.addEventListener('resize', triggerWindowResized);
    return () => window.removeEventListener('resize', triggerWindowResized);
  }, []);

  return (
    <div
      className={'transition-all duration-300 ease overflow-hidden'}
      style={{
        height: height || undefined,
        width: width || undefined,
      }}
    >
      <div className={className} ref={ref}>
        {children}
      </div>
    </div>
  );
};

export default FlexSizeWrapper;
