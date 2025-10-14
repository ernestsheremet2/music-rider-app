interface TypographyProps {
  children: React.ReactNode;
}

export function TypographyH1({ children }: TypographyProps) {
  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
      {children}
    </h1>
  );
}

export function TypographyH2({ children }: TypographyProps) {
  return (
    <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
      {children}
    </h2>
  );
}

export function TypographyH3({ children }: TypographyProps) {
  return <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">{children}</h3>;
}

export function TypographyH4({ children }: TypographyProps) {
  return (
    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
      {children}
    </h4>
  );
}

export function TypographyP({ children }: TypographyProps) {
  return (
    <p className="leading-7 [&:not(:first-child)]:mt-6">
      {children}
    </p>
  );
}

export function TypographyBlockquote({ children }: TypographyProps) {
  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic">
      {children}
    </blockquote>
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
              <th key={index} className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="even:bg-muted m-0 border-t p-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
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
    ? "my-6 ml-6 list-decimal [&>li]:mt-2" 
    : "my-6 ml-6 list-disc [&>li]:mt-2";

  return (
    <ListComponent className={listClass}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ListComponent>
  );
}

export function TypographyInlineCode({ children }: TypographyProps) {
  return (
    <code className="bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">
      {children}
    </code>
  );
}

export function TypographyLead({ children }: TypographyProps) {
  return (
    <p className="text-muted-foreground text-xl">
      {children}
    </p>
  );
}

export function TypographyLarge({ children }: TypographyProps) {
  return <div className="text-lg font-semibold">{children}</div>;
}

export function TypographySmall({ children }: TypographyProps) {
  return <small className="text-sm leading-none font-medium">{children}</small>;
}

export function TypographyMuted({ children }: TypographyProps) {
  return <p className="text-muted-foreground text-sm">{children}</p>;
}
