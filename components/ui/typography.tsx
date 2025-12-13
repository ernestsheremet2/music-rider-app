import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface TypographyProps {
  children: ReactNode;
  className?: string;
}

export function TypographyH1({ children, className }: TypographyProps) {
  return (
    <h1
      className={cn(
        'scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance',
        className,
      )}
    >
      {children}
    </h1>
  );
}

export function TypographyH2({ children, className }: TypographyProps) {
  return (
    <h2
      className={cn(
        'scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0',
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function TypographyH3({ children, className }: TypographyProps) {
  return (
    <h3 className={cn('scroll-m-20 text-2xl font-semibold tracking-tight', className)}>
      {children}
    </h3>
  );
}

export function TypographyH4({ children, className }: TypographyProps) {
  return (
    <h4 className={cn('scroll-m-20 text-xl font-semibold tracking-tight', className)}>
      {children}
    </h4>
  );
}

export function TypographyP({ children, className }: TypographyProps) {
  return <p className={cn('leading-7', className)}>{children}</p>;
  // [&:not(:last-child)]:mb-6
}

export function TypographyBlockquote({ children, className }: TypographyProps) {
  return (
    <blockquote className={cn('mt-6 border-l-2 pl-6 italic', className)}>{children}</blockquote>
  );
}

interface TypographyTableProps {
  headers: string[];
  rows: string[][];
}

export function TypographyTable({ headers, rows }: TypographyTableProps) {
  return (
    <div className="my-6 w-full overflow-y-auto">
      <table className="w-full">
        <thead>
          <tr className="even:bg-muted m-0 border-t p-0">
            {headers.map((header, index) => (
              <th
                key={index}
                className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="even:bg-muted m-0 border-t p-0">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface TypographyListProps {
  items: string[];
  ordered?: boolean;
}

export function TypographyList({ items, ordered = false }: TypographyListProps) {
  const ListComponent = ordered ? 'ol' : 'ul';
  const listClass = ordered
    ? 'ml-6 list-decimal [&>li]:mt-2'
    : 'ml-6 list-disc [&>li]:mt-2';

  return (
    <ListComponent className={listClass}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ListComponent>
  );
}

export function TypographyInlineCode({ children, className }: TypographyProps) {
  return (
    <code
      className={cn(
        'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
        className,
      )}
    >
      {children}
    </code>
  );
}

export function TypographyLead({ children, className }: TypographyProps) {
  return <p className={cn('text-xl text-muted-foreground', className)}>{children}</p>;
}

export function TypographyLarge({ children, className }: TypographyProps) {
  return <div className={cn('text-lg font-semibold leading-none', className)}>{children}</div>;
}

export function TypographySmall({ children, className }: TypographyProps) {
  return <small className={cn('text-sm font-medium leading-none', className)}>{children}</small>;
}

export function TypographyMicro({ children, className }: TypographyProps) {
  return <small className={cn('text-[12px] text-muted-foreground', className)}>{children}</small>;
}

export function TypographyMuted({ children, className }: TypographyProps) {
  return <p className={cn('text-sm text-muted-foreground', className)}>{children}</p>;
}
