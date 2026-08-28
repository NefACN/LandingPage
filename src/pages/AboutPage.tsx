import React from "react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full bg-[#f5f5f5] pb-24 pt-32 text-[#231942]">
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Título de la sección */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.3em] text-[#6d28d9]">
            Nuestra Identidad
          </p>
          <h1 className="bg-gradient-to-r from-[#231942] via-[#6d28d9] to-[#231942] bg-clip-text text-[2.5rem] font-black uppercase tracking-tight text-transparent sm:text-5xl md:text-6xl">
            Nosotros
          </h1>
        </div>

        {/* BENTO GRID: Estructura de tarjetas de cristal claro (Sin luces) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">

          {/* TARJETA 1: ¿Qué son? */}
          <article className="group relative col-span-1 overflow-hidden rounded-[2.5rem] border border-[#e7e1f2] bg-white p-10 shadow-xl shadow-[#231942]/5 transition-all duration-500 hover:border-[#c4b5fd] hover:shadow-2xl hover:shadow-[#6d28d9]/10 md:col-span-2 lg:p-14">
            
            <h2 className="relative mb-8 text-3xl font-bold tracking-tight text-[#231942] md:text-4xl">
              ¿Qué son las <span className="text-[#6d28d9]">Academias TI?</span>
            </h2>
            <div className="relative space-y-6 text-lg leading-relaxed text-[#5c5470] md:text-xl">
              <p>
                Las Academias de Tecnología de Información (Academias TI) de UNIVALLE son una iniciativa institucional orientada a integrar en los programas académicos universitarios competencias certificadas de nivel internacional, reconocidas en el mercado laboral actual.
              </p>
              <p>
                Estas academias funcionan como un puente entre la formación académica y las demandas del mundo profesional, al vincular las materias de los planes de estudio con procesos de capacitación y certificación avalados por empresas y organizaciones multinacionales líderes en el ámbito tecnológico.
              </p>
              <p>
                Gracias a esta estrategia, los estudiantes, egresados, docentes y administrativos pueden acceder a programas de formación en competencias digitales de alta demanda, respaldadas por certificaciones internacionales, que fortalecen su perfil profesional, amplían sus oportunidades laborales y posicionan a UNIVALLE como una institución innovadora y competitiva en el ámbito educativo.
              </p>
            </div>
          </article>

          {/* TARJETA 2: Objetivo */}
          <article className="group relative col-span-1 overflow-hidden rounded-[2.5rem] border border-[#e7e1f2] bg-gradient-to-br from-[#f9f5ff] to-white p-10 shadow-lg shadow-[#231942]/5 transition-all duration-500 hover:border-[#c4b5fd] md:col-span-2">
            <div className="flex flex-col items-center text-center">
              
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f4eeff] text-[#6d28d9] transition-transform group-hover:scale-110">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-[#231942]">
                Objetivo
              </h2>
              <p className="max-w-4xl text-lg leading-relaxed text-[#5c5470] md:text-xl">
                Fortalecer la formación profesional de los estudiantes de UNIVALLE mediante la implementación de Academias de Tecnología de Información que integren competencias certificadas reconocidas a nivel nacional e internacional, incrementando su empleabilidad, el atractivo de la propuesta académica y la vinculación con el mercado laboral global.
              </p>
            </div>
          </article>

          {/* TARJETA 3: Misión */}
          <article className="group relative col-span-1 overflow-hidden rounded-[2.5rem] border border-[#e7e1f2] bg-white p-10 shadow-md shadow-[#231942]/5 transition-all duration-500 hover:-translate-y-2 hover:border-[#c4b5fd] hover:shadow-xl">
            
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f4eeff] text-[#6d28d9]">
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#231942]">
              Misión
            </h2>
            <p className="text-base leading-relaxed text-[#5c5470]">
              Impulsar la formación académica y profesional de los estudiantes, docentes y egresados de UNIVALLE a través de la vinculación con academias internacionales de TI, promoviendo certificaciones reconocidas, capacitación continua y convenios estratégicos que fortalezcan sus competencias digitales, fomenten la innovación educativa y contribuyan al desarrollo tecnológico del país y la región.
            </p>
          </article>

          {/* TARJETA 4: Visión */}
          <article className="group relative col-span-1 overflow-hidden rounded-[2.5rem] border border-[#e7e1f2] bg-white p-10 shadow-md shadow-[#231942]/5 transition-all duration-500 hover:-translate-y-2 hover:border-[#c4b5fd] hover:shadow-xl">
            
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f4eeff] text-[#6d28d9]">
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#231942]">
              Visión
            </h2>
            <p className="text-base leading-relaxed text-[#5c5470]">
              Consolidar a UNIVALLE como una institución innovadora que prepara profesionales altamente competitivos, con certificaciones internacionales que respalden su desempeño en un mundo digital y globalizado, siendo un referente en educación superior en Bolivia y Latinoamérica en la integración de competencias certificadas dentro de los programas académicos.
            </p>
          </article>

        </div>
      </div>
    </main>
  );
}