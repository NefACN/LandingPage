function Footer() {
  return (
    <footer className="border-t border-[#e7e1f2] bg-[#231942] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 lg:px-8">

        {/* Información */}
        <div>
          <h2 className="text-xl font-bold">
            Academias TI
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            Formación académica y competencias tecnológicas
            respaldadas por certificaciones internacionales.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider">
            Navegación
          </h3>

          <nav className="mt-4 flex flex-col gap-3">
            <a
              href="#inicio"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Inicio
            </a>

            <a
              href="#nosotros"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Nosotros
            </a>

            <a
              href="#academias"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Academias
            </a>

            <a
              href="#eventos"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Eventos
            </a>

            <a
              href="#contacto"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Contacto
            </a>
          </nav>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider">
            Contacto
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <p>Correo institucional</p>
            <p>Teléfono</p>
            <p>Ubicación</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
          <p className="text-center text-sm text-white/50">
            Departamento de Innovacion Educativa Academias TI © 2026
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;