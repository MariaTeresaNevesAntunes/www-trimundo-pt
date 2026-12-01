interface Props {
  /** Números dos ângulos (1 a 8) a destacar. */
  highlight?: number[];
  caption?: string;
  className?: string;
}

// r: y = 80, s: y = 200; secante t passa por (255, 80) e (165, 200)
const LABELS: { n: number; x: number; y: number }[] = [
  { n: 1, x: 238, y: 64 },
  { n: 2, x: 286, y: 64 },
  { n: 3, x: 220, y: 98 },
  { n: 4, x: 266, y: 98 },
  { n: 5, x: 148, y: 184 },
  { n: 6, x: 196, y: 184 },
  { n: 7, x: 130, y: 218 },
  { n: 8, x: 176, y: 218 },
];

const ParallelLinesDiagram = ({ highlight = [], caption, className = '' }: Props) => {
  const label = highlight.length
    ? `Duas retas paralelas r e s cortadas por uma secante t, com os ângulos ${highlight.join(' e ')} destacados`
    : 'Duas retas paralelas r e s cortadas por uma secante t, formando oito ângulos numerados de 1 a 8';

  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 420 280" role="img" aria-label={label} className="w-full max-w-md h-auto">
        {/* retas paralelas */}
        <line x1="30" y1="80" x2="390" y2="80" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
        <line x1="30" y1="200" x2="390" y2="200" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
        {/* marcas de paralelismo */}
        <path d="M 340 73 l 10 7 l -10 7" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        <path d="M 340 193 l 10 7 l -10 7" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        {/* secante */}
        <line x1="120" y1="260" x2="300" y2="20" stroke="hsl(var(--accent))" strokeWidth="3" strokeLinecap="round" />
        {/* nomes das retas */}
        <text x="398" y="85" fontSize="16" fontStyle="italic" fill="hsl(var(--foreground))">r</text>
        <text x="398" y="205" fontSize="16" fontStyle="italic" fill="hsl(var(--foreground))">s</text>
        <text x="306" y="22" fontSize="16" fontStyle="italic" fill="hsl(var(--foreground))">t</text>
        {/* ângulos */}
        {LABELS.map(({ n, x, y }) => {
          const on = highlight.includes(n);
          return (
            <g key={n}>
              <circle
                cx={x}
                cy={y}
                r="11"
                fill={on ? 'hsl(var(--primary))' : 'hsl(var(--card))'}
                stroke={on ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
              />
              <text
                x={x}
                y={y + 4.5}
                fontSize="13"
                fontWeight="600"
                textAnchor="middle"
                fill={on ? 'hsl(var(--primary-foreground))' : 'hsl(var(--muted-foreground))'}
              >
                {n}
              </text>
            </g>
          );
        })}
      </svg>
      {caption && <figcaption className="text-sm text-muted-foreground text-center mt-2">{caption}</figcaption>}
    </figure>
  );
};

export default ParallelLinesDiagram;
