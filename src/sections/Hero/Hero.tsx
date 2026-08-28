"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/videos/VideoHero3.mp4";
const PLAYBACK_RATE = 0.9;
const CROSSFADE_SECONDS = 0.6;

function Hero() {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef<"A" | "B">("A");
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeVideo, setActiveVideo] = useState<"A" | "B">("A");
  
  // Estado para la animación de entrada al hacer scroll
  const [showContent, setShowContent] = useState(false);

  // EFECTO DE SCROLL: Detecta cuándo el usuario baja la página
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowContent(true);
      } else {
        setShowContent(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // EFECTO DE VIDEO: Maneja el cruce y loop infinito sin romperse
  useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setIsLoaded(true);
      return;
    }

    let raf: number;
    let isSwapping = false; // Nuevo control de flujo más robusto

    [videoA, videoB].forEach((v) => {
      v.muted = true;
      v.loop = false; // El loop es manual
      v.playbackRate = PLAYBACK_RATE;
    });

    const tryPlay = (v: HTMLVideoElement) => {
      v.play().catch((err) => {
        console.log("Autoplay bloqueado por el navegador", err);
      });
    };

    const handleCanPlay = () => setIsLoaded(true);
    const handleLoadedMetadata = () => tryPlay(videoA);

    // Bucle de vigilancia de cuadros
    const watchLoop = () => {
      const currentActive = activeRef.current === "A" ? videoA : videoB;
      const currentStandby = activeRef.current === "A" ? videoB : videoA;

      // 1. Iniciar el cruce (Fade) si estamos al final del video activo
      if (
        !isSwapping &&
        currentActive.duration &&
        currentActive.duration - currentActive.currentTime <= CROSSFADE_SECONDS
      ) {
        isSwapping = true; // Ponemos el candado

        // Preparamos y damos play al video de reserva
        currentStandby.currentTime = 0;
        tryPlay(currentStandby);

        // Cambiamos el estado visual
        activeRef.current = activeRef.current === "A" ? "B" : "A";
        setActiveVideo(activeRef.current);
      }

      // 2. Apagar cualquier video que llegue a su final para evitar desfases
      [videoA, videoB].forEach((v) => {
        if (v.duration && v.currentTime >= v.duration - 0.05) {
          v.pause();
        }
      });

      // 3. Quitar el candado de forma segura
      // Evaluamos el nuevo video que ya se está mostrando. 
      // Si ya avanzó un poco (más de medio segundo) quitamos el candado.
      const newActive = activeRef.current === "A" ? videoA : videoB;
      if (
        isSwapping && 
        newActive.currentTime > 0.5 && 
        newActive.currentTime < newActive.duration - CROSSFADE_SECONDS - 1
      ) {
        isSwapping = false;
      }

      raf = requestAnimationFrame(watchLoop);
    };

    if (videoA.readyState >= 3) {
      tryPlay(videoA);
      setIsLoaded(true);
    }

    videoA.addEventListener("loadedmetadata", handleLoadedMetadata);
    videoA.addEventListener("canplay", handleCanPlay);
    raf = requestAnimationFrame(watchLoop);

    return () => {
      cancelAnimationFrame(raf);
      videoA.removeEventListener("loadedmetadata", handleLoadedMetadata);
      videoA.removeEventListener("canplay", handleCanPlay);
    };
  }, []);

  return (
    <section className="sticky top-0 z-0 min-h-[100svh] overflow-hidden bg-[#05020a]">
      {/* Videos cruzados */}
      <video
        ref={videoARef}
        muted
        playsInline
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
          isLoaded && activeVideo === "A" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDuration: `${CROSSFADE_SECONDS * 1000}ms`,
          filter: "brightness(1) contrast(1) saturate(1)",
          objectPosition: "center 30%",
        }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
      <video
        ref={videoBRef}
        muted
        playsInline
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
          isLoaded && activeVideo === "B" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDuration: `${CROSSFADE_SECONDS * 1000}ms`,
          filter: "brightness(1) contrast(1) saturate(1)",
          objectPosition: "center 30%",
        }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Contenido Central */}
      <div className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center px-4">
        
        {/* Aura adaptativa al scroll */}
        <div 
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[40vh] w-[80vw] max-w-4xl rounded-[100%] bg-[#0a0314]/50 blur-[80px] md:blur-[100px] transition-opacity duration-1000 ${
            showContent ? "opacity-100" : "opacity-0"
          }`}
        ></div>

        {/* Textos con animación fade-in-up al hacer scroll */}
        <div 
          className={`relative flex flex-col items-center text-center transition-all duration-1000 ease-out ${
            showContent 
              ? "translate-y-0 opacity-100 blur-none" 
              : "translate-y-24 opacity-0 blur-sm"
          }`}
        >
          <p className="mb-6 text-[13px] font-bold uppercase tracking-[0.3em] text-[#3d348b] drop-shadow-md sm:text-[13px]">
            Departamento de Innovación Educativa Academias TI
          </p>

          <h1 className="max-w-6xl text-[3rem] font-black uppercase leading-[0.95] tracking-tighter text-white drop-shadow-2xl sm:text-[4.5rem] md:text-[6rem] lg:text-[7rem] lg:leading-[0.88]">
            Conectamos <br className="hidden md:block" /> profesionales
            <span className="block mt-2 md:mt-4 bg-gradient-to-r from-gray-100 via-[#a78bfa] to-[#4c1d95] bg-clip-text text-transparent drop-shadow-sm">
              con un mundo de oportunidades
            </span>
          </h1>

          <a
            href="#academias"
            className="group mt-14 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1a0b2e]/80 px-10 py-5 text-base font-bold text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#a78bfa]/50 hover:bg-[#2d1b4e] focus-visible:outline-none"
          >
            Explorar academias
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Indicador de scroll (desaparece al bajar) */}
      <div 
        className={`absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 transition-opacity duration-500 ${
          showContent ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
          Descubre más
        </span>
        <div className="h-10 w-px bg-gradient-to-b from-white/50 to-transparent animate-bounce"></div>
      </div>
    </section>
  );
}

export default Hero;