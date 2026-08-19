type FloralCornerProps = {
  className?: string;
};

/**
 * A small gold/teal floral sprig — stem, leaf pairs, and a five-petal blossom —
 * echoing the corner ornaments on the reference card. Anchored at the element's
 * own top-left corner; rotate/flip the wrapper with a CSS transform to aim it at
 * whichever corner of the frame it's placed in.
 */
export function FloralCorner({ className }: FloralCornerProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        d="M 8 8 C 30 14, 46 30, 54 54 C 60 74, 74 84, 96 90"
        fill="none"
        stroke="currentColor"
        className="text-gold"
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {[
        { cx: 22, cy: 15, rot: -35 },
        { cx: 36, cy: 32, rot: 15 },
        { cx: 48, cy: 50, rot: -25 },
        { cx: 62, cy: 66, rot: 25 },
      ].map((leaf) => (
        <ellipse
          key={leaf.cx}
          cx={leaf.cx}
          cy={leaf.cy}
          rx={9}
          ry={4}
          transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
          className="text-maroon"
          fill="currentColor"
          opacity={0.55}
        />
      ))}

      <g transform="translate(90, 92)">
        {[0, 72, 144, 216, 288].map((rot) => (
          <ellipse key={rot} cx={0} cy={-7} rx={4} ry={7} transform={`rotate(${rot})`} className="text-gold" fill="currentColor" opacity={0.85} />
        ))}
        <circle r={3} className="text-maroon" fill="currentColor" />
      </g>
    </svg>
  );
}
