/** Nested chevron pattern at the Rekon Angle. Navy #16335C stroke on navy, decorative only. */
export function Roofline({ className, offsets = [120, 176, 232], viewBox = "0 0 1440 640", preserve = "xMaxYMax slice" }: {
  className?: string; offsets?: number[]; viewBox?: string; preserve?: string;
}) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox={viewBox} preserveAspectRatio={preserve} fill="none" strokeWidth="2.5">
      {offsets.map((y) => (
        <polyline key={y} points="0,637 1000,60 2000,637" stroke="#16335C" transform={`translate(0,${y})`} />
      ))}
    </svg>
  );
}
