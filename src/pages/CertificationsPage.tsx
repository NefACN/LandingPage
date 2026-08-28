
const sedes = [
  {
    id: 1,
    title: "UNIVALLE",
    img: "/imagenes/personVue/PersonaVueUni.png",
  },
  {
    id: 2,
    title: "La Paz",
    img: "/imagenes/personVue/PersonVueLP.png",
  },
  {
    id: 3,
    title: "Cochabamba",
    img: "/imagenes/personVue/PersonVueCbba.png",
  },
  {
    id: 4,
    title: "Santa Cruz",
    img: "/imagenes/personVue/PersonVueSZ.png",
  },
];

export default function CertificationsPage() {
  return (
    <main className="w-full bg-[#f3effc] text-[#231942]">
      <section className="flex w-full flex-col">
        {sedes.map((sede) => (
          <article
            key={sede.id}
            className="flex h-screen w-full flex-col items-center justify-center p-4 sm:p-6 md:p-8 text-center"
          >
         

            <figure className="flex flex-grow w-full max-w-7xl items-center justify-center">
              <img
                src={sede.img}
                alt={`Centro de certificación Pearson Vue en ${sede.title}`}
                loading="lazy"
                
                className="w-auto h-auto max-w-full max-h-[70vh] md:max-h-full object-contain"
                style={{
                  WebkitMaskImage: "radial-gradient(circle, black 40%, transparent 95%)",
                  maskImage: "radial-gradient(circle, black 40%, transparent 95%)",
                }}
              />
            </figure>

          </article>
        ))}
      </section>
    </main>
  );
}