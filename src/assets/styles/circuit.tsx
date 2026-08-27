import { useEffect, useId, useState, type RefObject } from "react";

/**
 * Progreso 0→1 de una sección mientras cruza el viewport, reversible
 * (sube al bajar el scroll, baja al subirlo). `speed` comprime o
 * expande el tramo de scroll necesario para completar el progreso:
 * 0.55 = se completa en poco más de media pantalla de scroll.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  speed = 0.55
) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh * speed);
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return progress;
}

type Trace = { d: string; node: { x: number; y: number }; delay: number };

const BASE_TRACES: Trace[] = [
  { d: "M0,10 H45 V-8", node: { x: 45, y: -8 }, delay: 0 },
  { d: "M0,45 H30 V20 H80", node: { x: 80, y: 20 }, delay: 0.08 },
  { d: "M0,75 H40 V95 H95", node: { x: 95, y: 95 }, delay: 0.16 },
  { d: "M10,115 H60 V135", node: { x: 60, y: 135 }, delay: 0.24 },
  { d: "M0,160 H50", node: { x: 50, y: 160 }, delay: 0.32 },
];

const mirrorTraces = (traces: Trace[]): Trace[] =>
  traces.map((t) => ({
    ...t,
    d: t.d
      .replace(/(-?\d+(\.\d+)?),/g, (_m, num) => `${260 - Number(num)},`)
      .replace(/H(-?\d+(\.\d+)?)/g, (_m, num) => `H${260 - Number(num)}`),
    node: { x: 260 - t.node.x, y: t.node.y },
  }));

type CircuitSideProps = {
  traces: Trace[];
  progress: number;
  gradientId: string;
  glowId: string;
  pulseDelayOffset: number;
  side: "left" | "right";
};


// function CircuitSide({
//   traces,
//   progress,
//   gradientId,
//   glowId,
//   pulseDelayOffset,
//   side,
// }: CircuitSideProps) {
//   const traceOpacity = (delay: number) =>
//     Math.min(Math.max((progress - delay) / (1 - delay || 1), 0), 1);

//   return (
//     <svg
//       className={`pointer-events-none absolute top-1/2 hidden h-[340px] w-[260px] -translate-y-1/2 lg:block ${
//         side === "left" ? "right-full mr-6" : "left-full ml-6"
//       }`}
//       viewBox="-10 -20 270 200"
//       fill="none"
//     >
//       {/* ...el resto queda igual... */}
//     </svg>
//   );
// }

function CircuitSide({
  traces,
  progress,
  gradientId,
  glowId,
  pulseDelayOffset,
  side,
}: CircuitSideProps) {
  const traceOpacity = (delay: number) =>
    Math.min(Math.max((progress - delay) / (1 - delay || 1), 0), 1);

  return (
    <svg
      className={`pointer-events-none absolute top-1/2 hidden h-[340px] w-[260px] -translate-y-1/2 lg:block ${
        side === "left" ? "right-full mr-6" : "left-full ml-6"
      }`}
      viewBox="-10 -20 270 200"
      fill="none"
    >
      {traces.map((trace, i) => {
        const op = traceOpacity(trace.delay);
        return (
          <g key={i} style={{ opacity: op, transition: "opacity 0.2s linear" }}>
            <path
              d={trace.d}
              stroke={`url(#${gradientId})`}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx={trace.node.x}
              cy={trace.node.y}
              r="4"
              fill="#bfe0ff"
              filter={`url(#${glowId})`}
            />
            {op > 0.6 && (
              <circle r="2.4" fill="#ffffff" filter={`url(#${glowId})`}>
                <animateMotion
                  path={trace.d}
                  dur="2.8s"
                  begin={`${trace.delay + pulseDelayOffset}s`}
                  repeatCount="indefinite"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="linear"
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.85;1"
                  dur="2.8s"
                  begin={`${trace.delay + pulseDelayOffset}s`}
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

type CircuitDecorationProps = {
  /** Progreso 0→1, normalmente el valor devuelto por useScrollProgress */
  progress: number;
  /** Qué lado(s) dibujar. Por defecto ambos. */
  sides?: "left" | "right" | "both";
};

/**
 * Decoración de circuito con nodos brillantes, reutilizable en cualquier
 * sección. Uso típico:
 *
 *   const sectionRef = useRef<HTMLElement>(null);
 *   const progress = useScrollProgress(sectionRef);
 *   ...
 *   <section ref={sectionRef} className="relative overflow-hidden">
 *     <CircuitDecoration progress={progress} />
 *     ...contenido...
 *   </section>
 */
function CircuitDecoration({ progress, sides = "both" }: CircuitDecorationProps) {
  const uid = useId().replace(/:/g, "");
  const gradLeftId = `traceGradLeft-${uid}`;
  const gradRightId = `traceGradRight-${uid}`;
  const glowId = `nodeGlow-${uid}`;

  const leftTraces = BASE_TRACES;
  const rightTraces = mirrorTraces(BASE_TRACES);

  return (
    <>
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id={gradLeftId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c5cff" />
            <stop offset="100%" stopColor="#3c1f9e" />
          </linearGradient>
          <linearGradient id={gradRightId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5a3cff" />
            <stop offset="100%" stopColor="#2a0f8f" />
          </linearGradient>
          <filter id={glowId} x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Contenedor "fantasma" del mismo ancho que el contenido (max-w-7xl).
          Todo lo que se dibuje adentro queda anclado a ESE borde,
          nunca al borde de la pantalla, así nunca invade el texto. */}
      <div className="pointer-events-none absolute inset-0">
        <div className="relative mx-auto h-full max-w-7xl">
          {(sides === "both" || sides === "left") && (
            <CircuitSide
              traces={leftTraces}
              progress={progress}
              gradientId={gradLeftId}
              glowId={glowId}
              pulseDelayOffset={0}
              side="left"
            />
          )}
          {(sides === "both" || sides === "right") && (
            <CircuitSide
              traces={rightTraces}
              progress={progress}
              gradientId={gradRightId}
              glowId={glowId}
              pulseDelayOffset={0.4}
              side="right"
            />
          )}
        </div>
      </div>
    </>
  );
}

export default CircuitDecoration;