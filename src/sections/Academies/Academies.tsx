import { useRef } from "react";
import { academies } from "./academiesData";
import AcademyCard from "./AcademiesCard";
import CircuitDecoration, { useScrollProgress } from "../../assets/styles/circuit";

function Academies() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(sectionRef);

  const eased = 1 - Math.pow(1 - progress, 2);
  const textProgress = (offset: number) =>
    Math.min(Math.max(progress * 1.3 - offset, 0), 1);

  const cardsVisible = progress > 0.08;

  return (
    <section
      ref={sectionRef}
      id="academias"
      className="relative px-6 py-24 lg:px-8"
    >
      <CircuitDecoration progress={progress} />

      <div
        className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#5e548e]/10 to-transparent lg:block"
        style={{ opacity: eased }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl px-0 md:px-0">
          <span
            className="inline-block text-sm font-semibold uppercase tracking-wider text-[#5e548e]"
            style={{
              opacity: eased,
              transform: `translateY(${(1 - eased) * 12}px)`,
            }}
          >
            Catálogo
          </span>

          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-[#231942] md:text-4xl"
            style={{
              opacity: textProgress(0.05),
              transform: `translateY(${(1 - textProgress(0.05)) * 16}px)`,
            }}
          >
            Convenios
          </h2>

          <p
            className="mt-6 text-base leading-7 text-[#5c5470]"
            style={{
              opacity: textProgress(0.12),
              transform: `translateY(${(1 - textProgress(0.12)) * 16}px)`,
            }}
          >
            Conoce las organizaciones y plataformas que forman parte de la
            formación y certificación.
          </p>
        </div>

        <div
          className="
            mt-12 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4
            [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
            md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0
            lg:grid-cols-3
          "
        >
          {academies.map((academy, index) => (
            <div
              key={academy.name}
              className="w-[78%] flex-shrink-0 snap-center sm:w-[55%] md:w-auto"
            >
              <AcademyCard
                name={academy.name}
                logoUrl={academy.logoUrl}
                brand={academy.brand}
                isVisible={cardsVisible}
                delayMs={index * 60}
              />
            </div>
          ))}
        </div>

        <div className="mt-3 flex justify-center gap-1.5 md:hidden">
          {academies.map((academy) => (
            <span
              key={academy.name}
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[#5e548e]/20"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Academies;