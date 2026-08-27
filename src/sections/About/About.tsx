import { useRef } from "react";
import CircuitDecoration , {useScrollProgress} from "../../assets/styles/circuit";

function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(sectionRef);

  const eased = 1 - Math.pow(1 - progress, 2);

  const textProgress = (offset: number) =>
    Math.min(Math.max(progress * 1.3 - offset, 0), 1);

  return (
    
    <section
      ref={sectionRef}
      id="nosotros"
      className="relative z-10 overflow-hidden rounded-t-[2.5rem] bg-white px-6 py-24 shadow-[0_-20px_60px_-15px_rgba(35,25,66,0.25)] lg:px-8"
      style={{ transform: `translateY(${(1 - eased) * 24}px)` }}
    >
      <CircuitDecoration progress={progress} />

      {/* Línea vertical decorativa al centro-fondo (muy sutil) */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#5e548e]/10 to-transparent lg:block"
        style={{ opacity: eased }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span
            className="inline-block text-sm font-semibold uppercase tracking-wider text-[#5e548e]"
            style={{
              opacity: eased,
              transform: `translateY(${(1 - eased) * 12}px)`,
            }}
          >
            Academias TI
          </span>

          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-[#231942] md:text-4xl"
            style={{
              opacity: textProgress(0.05),
              transform: `translateY(${(1 - textProgress(0.05)) * 16}px)`,
            }}
          >
            Formación académica conectada con el mundo profesional
          </h2>

          <p
            className="mt-6 text-base leading-7 text-[#5c5470]"
            style={{
              opacity: textProgress(0.12),
              transform: `translateY(${(1 - textProgress(0.12)) * 16}px)`,
            }}
          >
            Las Academias de Tecnología de Información son una iniciativa
            institucional orientada a integrar competencias tecnológicas
            certificadas de nivel internacional en los programas académicos
            universitarios.
          </p>

          <p
            className="mt-4 text-base leading-7 text-[#5c5470]"
            style={{
              opacity: textProgress(0.18),
              transform: `translateY(${(1 - textProgress(0.18)) * 16}px)`,
            }}
          >
            Estas academias conectan la formación académica con las demandas
            del mundo profesional mediante programas de capacitación y
            certificación respaldados por empresas y organizaciones líderes
            del sector tecnológico.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;