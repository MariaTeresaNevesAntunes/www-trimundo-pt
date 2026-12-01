interface Props {
  /** Amplitude em graus (0 a 360). */
  degrees: number;
  label: string;
}

const CX = 80;
const CY = 72;
const R = 58;
const ARC = 20;

const AngleFigure = ({ degrees, label }: Props) => {
  const rad = (degrees * Math.PI) / 180;
  const ex = CX + R * Math.cos(rad);
  const ey = CY - R * Math.sin(rad);
  const ax = CX + ARC * Math.cos(rad);
  const ay = CY - ARC * Math.sin(rad);

  return (
    <svg viewBox="0 0 160 100" role="img" aria-label={label} className="w-full max-w-[160px] h-auto mx-auto">
      {degrees === 360 ? (
        <circle cx={CX} cy={CY} r={ARC} fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--accent))" strokeWidth="2" />
      ) : degrees === 90 ? (
        <rect x={CX} y={CY - 14} width="14" height="14" fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--accent))" strokeWidth="2" />
      ) : (
        <path
          d={`M ${CX} ${CY} L ${CX + ARC} ${CY} A ${ARC} ${ARC} 0 ${degrees > 180 ? 1 : 0} 0 ${ax} ${ay} Z`}
          fill="hsl(var(--primary) / 0.15)"
          stroke="hsl(var(--accent))"
          strokeWidth="2"
        />
      )}
      <line x1={CX} y1={CY} x2={CX + R} y2={CY} stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
      <line x1={CX} y1={CY} x2={ex} y2={ey} stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
      <circle cx={CX} cy={CY} r="3.5" fill="hsl(var(--primary))" />
    </svg>
  );
};

export default AngleFigure;
