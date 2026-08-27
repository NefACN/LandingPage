import { useRef } from "react";
import EventCard from "./EventsCard";
import CircuitDecoration, { useScrollProgress } from "../../assets/styles/circuit";

const events = [
  {
    title: "Evento de las Academias TI",
    description:
      "Conoce las próximas actividades y novedades relacionadas con las Academias TI.",
    date: "Próximamente",
  },
  {
    title: "Capacitaciones y talleres",
    description:
      "Participa en actividades de formación orientadas al desarrollo de competencias tecnológicas.",
    date: "Próximamente",
  },
  {
    title: "Noticias de las Academias TI",
    description:
      "Mantente informado sobre nuevas oportunidades, certificaciones y actividades.",
    date: "Noticias",
  },
];

function Events() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(sectionRef);

  const eased = 1 - Math.pow(1 - progress, 2);
  const textProgress = (offset: number) =>
    Math.min(Math.max(progress * 1.3 - offset, 0), 1);

  return (
    <section
      ref={sectionRef}
      id="eventos"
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
            Actualidad
          </span>

          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-[#231942] md:text-4xl"
            style={{
              opacity: textProgress(0.05),
              transform: `translateY(${(1 - textProgress(0.05)) * 16}px)`,
            }}
          >
            Noticias y eventos
          </h2>

          <p
            className="mt-4 text-base leading-7 text-[#5c5470]"
            style={{
              opacity: textProgress(0.12),
              transform: `translateY(${(1 - textProgress(0.12)) * 16}px)`,
            }}
          >
            Conoce las actividades, eventos y novedades relacionadas con las
            Academias TI.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => {
            const cardProgress = textProgress(0.18 + index * 0.05);
            return (
              <div
                key={event.title}
                style={{
                  opacity: cardProgress,
                  transform: `translateY(${(1 - cardProgress) * 20}px)`,
                }}
              >
                <EventCard
                  title={event.title}
                  description={event.description}
                  date={event.date}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Events;