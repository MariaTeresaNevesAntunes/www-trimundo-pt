interface Props {
  points: [number, number][];
  label: string;
  /** Índice do vértice onde desenhar a marca de ângulo reto. */
  rightAngleAt?: number;
}

const TriangleFigure = ({ points, label, rightAngleAt }: Props) => {
  const d = points.map((p) => p.join(',')).join(' ');
  const v = rightAngleAt !== undefined ? points[rightAngleAt] : null;
  return (
    <svg viewBox="0 0 120 100" role="img" aria-label={label} className="w-full max-w-[150px] h-auto mx-auto">
      <polygon points={d} fill="hsl(var(--primary) / 0.12)" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinejoin="round" />
      {v && (
        <rect x={v[0]} y={v[1] - 12} width="12" height="12" fill="none" stroke="hsl(var(--accent))" strokeWidth="2" />
      )}
    </svg>
  );
};

export default TriangleFigure;
