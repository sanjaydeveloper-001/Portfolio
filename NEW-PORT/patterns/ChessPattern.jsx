// Chess board without pieces: 8x8 squares in soft, varied shades.
// Shade per square is deterministic (no flicker between renders).
const SIZE = 8;

const shade = (r, c) => {
  const dark = (r + c) % 2 === 1;
  const n = (Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1; // stable pseudo-random
  const v = Math.abs(n);
  return dark ? 0.10 + v * 0.16 : 0.0 + v * 0.06; // dark squares vary more
};

export default function ChessPattern({ className = "" }) {
  const squares = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const dark = (r + c) % 2 === 1;
      squares.push(
        <rect
          key={`${r}-${c}`}
          x={c}
          y={r}
          width="1"
          height="1"
          fill={dark ? "#2A2522" : "#FFFFFF"}
          fillOpacity={dark ? shade(r, c) : 0.35 + shade(r, c)}
        />
      );
    }
  }

  return (
    <svg
      viewBox="0 0 8 8"
      className={className}
      aria-hidden="true"
      style={{
        // fade the board out towards the text side and the top
        WebkitMaskImage:
          "radial-gradient(ellipse at 70% 75%, #000 35%, transparent 75%)",
        maskImage:
          "radial-gradient(ellipse at 70% 75%, #000 35%, transparent 75%)",
      }}
    >
      {squares}
    </svg>
  );
}