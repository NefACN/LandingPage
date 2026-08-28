import { useState } from "react";
// 1. Importar Link
import { Link } from "react-router-dom"; 

const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "PersonVue", href: "/certifications" }, 
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e1f2] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        
        {/* Logo - Cambiado a Link */}
        <Link to="/" className="flex items-center">
          <img
            src="LogoAcademias.png"
            alt="Academias TI"
            className="h-14 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            // 3. Cambiar <a> por <Link> y href por to
            <Link
              key={link.label}
              to={link.href}
              className="text-lg font-medium text-[#5c5470] transition-colors hover:text-[#5e548e]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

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
              // También cambiar en el menú móvil
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#5c5470]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;