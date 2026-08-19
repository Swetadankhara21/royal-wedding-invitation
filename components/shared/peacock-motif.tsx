type PeacockMotifProps = {
  className?: string;
  /** Mirrors the whole emblem horizontally, so it can face into a corner from either side. */
  flip?: boolean;
};

/**
 * Stylized peacock emblem echoing the reference card's corner illustration — a
 * geometric fan of "eye" feathers rather than an attempt at a photorealistic bird,
 * since that level of illustration isn't something CSS/SVG can faithfully redraw.
 */
export function PeacockMotif({ className, flip = false }: PeacockMotifProps) {
  const feathers = [-170, -148, -126, -104, -82, -60, -38, -16].map((angle) => ({ angle }));

  const pivot = { x: 70, y: 150 };
  const tipR = 112;
  const eyeR = 92;

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const point = (angle: number, r: number) => ({
    x: pivot.x + r * Math.cos(toRad(angle)),
    y: pivot.y + r * Math.sin(toRad(angle)),
  });

  return (
    <svg
      viewBox="-45 25 225 175"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {feathers.map(({ angle }, index) => {
        const tip = point(angle, tipR);
        const eye = point(angle, eyeR);
        return (
          <g key={angle} opacity={0.55 + index * 0.02}>
            <line x1={pivot.x} y1={pivot.y} x2={tip.x} y2={tip.y} stroke="currentColor" className="text-gold" strokeWidth={1.4} />
            <circle cx={eye.x} cy={eye.y} r={9} className="text-gold" fill="none" stroke="currentColor" strokeWidth={1.6} />
            <circle cx={eye.x} cy={eye.y} r={3.4} className="text-maroon" fill="currentColor" />
          </g>
        );
      })}

      {/* body */}
      <ellipse cx={pivot.x} cy={pivot.y} rx={22} ry={30} className="text-maroon" fill="currentColor" opacity={0.85} />
      <ellipse cx={pivot.x} cy={pivot.y} rx={22} ry={30} className="text-gold" fill="none" stroke="currentColor" strokeWidth={1.4} />

      {/* neck + head */}
      <path
        d={`M ${pivot.x - 6} ${pivot.y - 24} C ${pivot.x - 22} ${pivot.y - 40}, ${pivot.x - 24} ${pivot.y - 58}, ${pivot.x - 16} ${pivot.y - 66}`}
        className="text-maroon"
        fill="none"
        stroke="currentColor"
        strokeWidth={9}
        strokeLinecap="round"
      />
      <circle cx={pivot.x - 16} cy={pivot.y - 68} r={7} className="text-maroon" fill="currentColor" />
      {/* crest */}
      <line x1={pivot.x - 18} y1={pivot.y - 74} x2={pivot.x - 21} y2={pivot.y - 84} stroke="currentColor" className="text-gold" strokeWidth={1.6} strokeLinecap="round" />
      <line x1={pivot.x - 15} y1={pivot.y - 75} x2={pivot.x - 15} y2={pivot.y - 86} stroke="currentColor" className="text-gold" strokeWidth={1.6} strokeLinecap="round" />
      <line x1={pivot.x - 12} y1={pivot.y - 74} x2={pivot.x - 9} y2={pivot.y - 84} stroke="currentColor" className="text-gold" strokeWidth={1.6} strokeLinecap="round" />
      {/* beak */}
      <path d={`M ${pivot.x - 22} ${pivot.y - 66} L ${pivot.x - 30} ${pivot.y - 64} L ${pivot.x - 22} ${pivot.y - 61} Z`} className="text-gold" fill="currentColor" />

      {/* legs */}
      <line x1={pivot.x - 6} y1={pivot.y + 28} x2={pivot.x - 10} y2={pivot.y + 48} className="text-maroon" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={pivot.x + 4} y1={pivot.y + 29} x2={pivot.x + 6} y2={pivot.y + 48} className="text-maroon" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  );
}
