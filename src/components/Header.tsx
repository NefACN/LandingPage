import { useState } from "react";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Academias", href: "#academias" },
  { label: "Eventos", href: "#eventos" },
  { label: "Contacto", href: "#contacto" },
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e1f2] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        
        {/* Logo */}
        <a href="#inicio" className="flex items-center">
          <img
            src="LogoAcademias.png"
            alt="Academias TI"
            className="h-14 w-auto"
          />
        </a>

        {/* Navegación desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-lg font-medium text-[#5c5470] transition-colors hover:text-[#5e548e]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botón móvil */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>

      {/* Menú móvil */}
      {open && (
        <nav className="border-t border-[#e7e1f2] bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#5c5470]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;