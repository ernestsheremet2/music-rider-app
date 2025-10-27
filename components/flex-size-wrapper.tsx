import { FC, JSX, useEffect, useRef, useState } from 'react';

interface FlexSizeWrapperProps {
  children: JSX.Element | JSX.Element[];
  className?: string;
}

const FlexSizeWrapper: FC<FlexSizeWrapperProps> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const resizeObserve = new ResizeObserver(entries => {
      entries.forEach(entry => {
        const [newWidth, newHeight] = [
          entry.target.getBoundingClientRect().width,
          entry.target.getBoundingClientRect().height,
        ];

        if (newWidth) {
          setWidth(newWidth);
        }

        if (newHeight) {
          setHeight(newHeight);
        }
      });
    });

    if (ref.current) {
      resizeObserve.observe(ref.current);
    }

    return () => (ref.current ? resizeObserve.unobserve(ref.current) : undefined);
  }, []);

  return (
    <div
      style={{
        transition: '0.3s ease all',
        overflow: 'hidden',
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
