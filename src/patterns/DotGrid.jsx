// Fine dot matrix that fades diagonally. Pure CSS, no SVG needed.
export default function DotGrid({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage: "radial-gradient(#2A2522 1.2px, transparent 1.4px)",
        backgroundSize: "16px 16px",
        opacity: 0.22,
        WebkitMaskImage: "linear-gradient(135deg, #000, transparent 70%)",
        maskImage: "linear-gradient(135deg, #000, transparent 70%)",
      }}
    />
  );
}