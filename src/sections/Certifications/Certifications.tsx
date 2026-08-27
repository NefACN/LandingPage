  import { useRef } from "react";
  import CircuitDecoration, { useScrollProgress } from "../../assets/styles/circuit";

  function Certifications() {
    const sectionRef = useRef<HTMLElement>(null);
    const progress = useScrollProgress(sectionRef);

    const eased = 1 - Math.pow(1 - progress, 2);
    const textProgress = (offset: number) =>
      Math.min(Math.max(progress * 1.3 - offset, 0), 1);

    return (
      <section
        ref={sectionRef}
        id="certificaciones"
        className="relative px-6 py-24 lg:px-8"
        style={{ transform: `translateY(${(1 - eased) * 24}px)` }}
      >
        <CircuitDecoration progress={progress} />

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
              Certificaciones
            </span>

            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-[#231942] md:text-4xl"
              style={{
                opacity: textProgress(0.05),
                transform: `translateY(${(1 - textProgress(0.05)) * 16}px)`,
              }}
            >
              Certificaciones con reconocimiento internacional
            </h2>

            <p
              className="mt-4 text-base leading-7 text-[#5c5470]"
              style={{
                opacity: textProgress(0.12),
                transform: `translateY(${(1 - textProgress(0.12)) * 16}px)`,
              }}
            >
              Las Academias TI brindan acceso a procesos de formación y
              certificación respaldados por organizaciones líderes del sector
              tecnológico.
            </p>
          </div>

          <div
            className="mt-10 rounded-2xl border border-[#e7e1f2] p-8"
            style={{
              opacity: textProgress(0.2),
              transform: `translateY(${(1 - textProgress(0.2)) * 20}px)`,
            }}
          >
            <h3 className="text-2xl font-semibold text-[#231942]">
              Pearson VUE
            </h3>

            <p className="mt-4 max-w-3xl text-base leading-7 text-[#5c5470]">
              Las Academias TI cuentan con un convenio que permite acceder a
              procesos de evaluación y certificación mediante Pearson VUE,
              plataforma reconocida para la realización de exámenes de
              certificación profesional.
            </p>

            <a
              href="#"
              className="mt-6 inline-flex rounded-lg bg-[#5e548e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#231942]"
            >
              Conocer más
            </a>
          </div>
        </div>
      </section>
    );
  }

  export default Certifications;