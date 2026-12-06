// Concentric hairline rings, like ripples in milk.
export default function Rings({ className = "", count = 9 }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx="200"
          cy="200"
          r={20 + i * 22}
          fill="none"
          stroke="#A0693E"
          strokeOpacity={0.5 - i * 0.05}
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}