type EventCardProps = {
  title: string;
  description: string;
  date: string;
};

function EventCard({
  title,
  description,
  date,
}: EventCardProps) {
  return (
    <article className="rounded-2xl border border-[#e7e1f2] p-6">
      <span className="text-sm font-medium text-[#5e548e]">
        {date}
      </span>

      <h3 className="mt-3 text-xl font-semibold text-[#231942]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[#5c5470]">
        {description}
      </p>

      <a
        href="#"
        className="mt-5 inline-block text-sm font-semibold text-[#5e548e]"
      >
        Leer más →
      </a>
    </article>
  );
}

export default EventCard;