/**
 * Renders the ATS score as an arc dial — a "control panel" readout rather
 * than a generic progress bar. The needle angle and color both encode the
 * score so it reads at a glance.
 */
export default function ATSGauge({ score = 0, size = 180 }) {
  const clamped = Math.max(0, Math.min(100, score));
  const startAngle = -120;
  const endAngle = 120;
  const angle = startAngle + (clamped / 100) * (endAngle - startAngle);

  const color = clamped >= 75 ? "var(--teal)" : clamped >= 50 ? "var(--brass)" : "var(--rose)";

  const r = size / 2 - 14;
  const cx = size / 2;
  const cy = size / 2;

  const polarToXY = (deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const arcPath = (a1, a2) => {
    const p1 = polarToXY(a1);
    const p2 = polarToXY(a2);
    const largeArc = a2 - a1 > 180 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y}`;
  };

  const needle = polarToXY(angle);

  return (
    <svg width={size} height={size * 0.72} viewBox={`0 0 ${size} ${size * 0.72}`}>
      <path
        d={arcPath(startAngle, endAngle)}
        fill="none"
        stroke="var(--panel-raised)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d={arcPath(startAngle, angle)}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <line x1={cx} y1={cy} x2={needle.x} y2={needle.y} stroke={color} strokeWidth="2" />
      <circle cx={cx} cy={cy} r="4" fill={color} />
      <text
        x={cx}
        y={cy - 18}
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="34"
        fontWeight="600"
        fill="var(--paper)"
      >
        {Math.round(clamped)}
      </text>
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        letterSpacing="0.08em"
        fill="var(--muted)"
      >
        ATS SCORE
      </text>
    </svg>
  );
}
