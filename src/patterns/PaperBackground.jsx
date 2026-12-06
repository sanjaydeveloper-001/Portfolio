import { useId } from "react";

// Slightly wrinkled graph paper. Pure SVG filters + CSS, no image files.
// Drop it as the first child of a `relative` container.
export default function PaperBackground({ className = "" }) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none bg-[#F4F4F2] ${className}`}
    >
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Big soft creases */}
          <filter id={`wrinkle-${id}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="5" seed="11" result="noise" />
            <feDiffuseLighting in="noise" lighting-color="#ffffff" surfaceScale="6" diffuseConstant="1.05">
              <feDistantLight azimuth="225" elevation="55" />
            </feDiffuseLighting>
          </filter>
          {/* Fine paper fibre grain */}
          <filter id={`grain-${id}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <rect width="100%" height="100%" filter={`url(#wrinkle-${id})`} />
        <rect width="100%" height="100%" filter={`url(#grain-${id})`} opacity="0.06" style={{ mixBlendMode: "multiply" }} />
      </svg>

      {/* Graph-paper grid: small squares + a stronger line every 5 */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "multiply",
          backgroundImage: `
            linear-gradient(rgba(60,60,60,0.10) 1px, transparent 1px),
            linear-gradient(90deg, rgba(60,60,60,0.10) 1px, transparent 1px),
            linear-gradient(rgba(60,60,60,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(60,60,60,0.05) 1px, transparent 1px)`,
          backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
        }}
      />

      {/* Soft vignette so edges feel like a sheet of paper */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.08) 100%)" }}
      />
    </div>
  );
}