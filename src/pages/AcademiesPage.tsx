import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { academies, generateId } from "../sections/Academies/academiesData"; 

export default function ConveniosPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <main className="relative min-h-screen w-full bg-[#fcfcfc] pb-24 pt-32 text-[#231942]">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.3em] text-[#6d28d9]">
            Red de Alianzas
          </p>
          {/* Título plano sin gradiente para mantener la sobriedad */}
          <h1 className="text-[2.5rem] font-black uppercase tracking-tight text-[#231942] sm:text-5xl md:text-6xl">
            Nuestros Convenios
          </h1>
          <p className="mt-6 text-lg text-[#5c5470]">
            Conoce el catálogo completo de organizaciones y plataformas internacionales que avalan nuestra formación.
          </p>
        </div>

        {/* Listado de Convenios - Estilo Landing Page Flat */}
        <div className="flex flex-col">
          {academies.map((academy, index) => {
            const academyId = generateId(academy.name);
            const [imgError, setImgError] = useState(false);
            const initial = academy.name.trim().charAt(0).toUpperCase();
            
            // Alternar diseño izquierda/derecha
            const isEven = index % 2 === 0;

            return (
              <article
                key={academy.name}
                id={academyId}
                // Sin bordes cerrados, solo una línea separadora superior y mucho padding (espaciado)
                className={`group relative flex flex-col items-center gap-12 border-t border-gray-200 py-16 md:gap-20 lg:py-24 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Zona de Imagen / Logo */}
                <div className="flex w-full justify-center md:w-5/12 lg:w-4/12">
                  <div 
                    className="relative flex h-48 w-48 items-center justify-center rounded-full sm:h-60 sm:w-60"
                    style={{ backgroundColor: academy.brand.light }}
                  >
                    {/* Círculo decorativo exterior que crece al hacer hover */}
                    <div 
                      className="absolute inset-0 scale-105 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-125"
                      style={{ backgroundColor: academy.brand.primary }}
                    ></div>

                    {academy.logoUrl && !imgError ? (
                      <img
                        src={academy.logoUrl}
                        alt={`Logo de ${academy.name}`}
                        className="relative z-10 h-28 w-28 object-contain transition-transform duration-500 group-hover:scale-110 sm:h-36 sm:w-36"
                        loading="lazy"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <span 
                        className="relative z-10 text-7xl font-bold transition-transform duration-500 group-hover:scale-110"
                        style={{ color: academy.brand.primary }}
                      >
                        {initial}
                      </span>
                    )}
                  </div>
                </div>

                {/* Zona de Texto (Flat y Editorial) */}
                <div className="flex w-full flex-col text-center md:w-7/12 md:text-left lg:w-8/12">
                  {/* Etiqueta dinámica con la marca */}
                  <div className="mb-4 flex items-center justify-center gap-4 md:justify-start">
                    <span className="h-px w-8" style={{ backgroundColor: academy.brand.primary }}></span>
                    <span 
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: academy.brand.primary }}
                    >
                      Partner Oficial
                    </span>
                  </div>
                  
                  <h2 className="text-3xl font-extrabold tracking-tight text-[#231942] sm:text-4xl lg:text-5xl">
                    {academy.name}
                  </h2>
                  
                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5c5470] md:text-xl">
                    {academy.description}
                  </p>
                  
                  {/* Botón Minimalista */}
                  <div className="mt-10 flex justify-center md:justify-start">
                    <a
                      href={academy.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-white transition-all hover:scale-105 hover:opacity-90"
                      style={{ backgroundColor: academy.brand.primary }}
                    >
                      Visitar sitio oficial
                      <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        
      </div>
    </main>
  );
}