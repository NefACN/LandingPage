"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/videos/VideoHero3.mp4";
const PLAYBACK_RATE = 0.9; // relentización estética
const CROSSFADE_SECONDS = 0.6; // duración del fundido, ajustada a la velocidad real

// Cifras del hero — reemplaza con los datos reales de tu institución
const CERTIFICATIONS_COUNT = "+250";
const INDUSTRY_RECOGNITION = "100%";

function Hero() {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef<"A" | "B">("A");
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeVideo, setActiveVideo] = useState<"A" | "B">("A");

  useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    // Respeta "movimiento reducido": deja el primer frame fijo, sin autoplay
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setIsLoaded(true);
      return;
    }

    let raf: number;
    let hasTriggeredSwap = false;

    [videoA, videoB].forEach((v) => {
      v.muted = true;
      v.loop = false; // el loop se maneja a mano para poder cruzar los clips
      v.playbackRate = PLAYBACK_RATE;
    });

    const tryPlay = (v: HTMLVideoElement) => {
      v.play().catch((err) => {
        console.log("No funka el Autoplay", err);
      });
    };

    const handleCanPlay = () => setIsLoaded(true);
    const handleLoadedMetadata = () => tryPlay(videoA);

    // El video que está detrás avanza en silencio, listo para tomar el relevo
    const primeStandby = (standby: HTMLVideoElement) => {
      standby.currentTime = 0;
      tryPlay(standby);
    };

    const watchLoop = () => {
      const current = activeRef.current === "A" ? videoA : videoB;
      const standby = activeRef.current === "A" ? videoB : videoA;

      if (
        current.duration &&
        !isNaN(current.duration) &&
        current.duration - current.currentTime <= CROSSFADE_SECONDS &&
        !hasTriggeredSwap
      ) {
        hasTriggeredSwap = true;
        primeStandby(standby);
        activeRef.current = activeRef.current === "A" ? "B" : "A";
        setActiveVideo(activeRef.current);
      }

      // clip sobrepuesto una vez que termina
      if (
        current.duration &&
        !isNaN(current.duration) &&
        current.currentTime >= current.duration - 0.05 &&
        hasTriggeredSwap
      ) {
        current.currentTime = 0;
        current.pause();
        hasTriggeredSwap = false;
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
    // El video activo se sigue con activeRef (no con estado), por eso el
    // efecto solo necesita montarse una vez: nunca hay que reenganchar
    // listeners en cada crossfade.
  }, []);

  return (
    <section className="sticky top-0 z-0 min-h-[100svh] overflow-hidden bg-[#f4eeff]">
      {/* Videos cruzados */}
      <video
        ref={videoARef}
        muted
        playsInline
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity ease-in-out ${
          isLoaded && activeVideo === "A" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDuration: `${CROSSFADE_SECONDS * 1000}ms`,
          filter: "brightness(1.12) contrast(0.92) saturate(0.85)",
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
        className={`absolute inset-0 h-full w-full object-cover transition-opacity ease-in-out ${
          isLoaded && activeVideo === "B" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDuration: `${CROSSFADE_SECONDS * 1000}ms`,
          filter: "brightness(1.12) contrast(0.92) saturate(0.85)",
          objectPosition: "center 30%",
        }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Velo diagonal claro — da legibilidad al texto sin oscurecer el video */}
      <div
        className="absolute inset-y-0 left-0 w-[65%] sm:w-[52%]"
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.1) 100%)",
          clipPath: "polygon(0 0, 75% 0, 45% 100%, 0 100%)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-[40%] sm:w-[30%]"
        style={{
          background:
            "linear-gradient(295deg, rgba(255,255,255,0.5) 0%, transparent 65%)",
          clipPath: "polygon(30% 0, 100% 0, 100% 100%, 60% 100%)",
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid w-full items-end gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            {/* Columna de texto */}
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#7c3aed]/60 sm:w-8" />
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7c3aed] sm:text-[13px] sm:tracking-[0.2em]">
                  Departamento de Innovación Educativa Academias TI
                </span>
              </div>

              <h1 className="mt-5 max-w-2xl text-[2rem] font-bold leading-[1.12] tracking-[-0.01em] text-[#241242] sm:mt-6 sm:text-5xl md:text-6xl md:leading-[1.06] md:tracking-tight">
                CONECTAMOS PROFESIONALES CON UN MUNDO DE OPORTUNIDADES
              </h1>

              <p className="mt-5 max-w-lg text-[15px] leading-7 text-[#4b3b6b]/90 sm:mt-6 sm:text-base md:text-lg">
                Las Academias TI integran formación especializada y
                certificaciones internacionales para fortalecer las
                competencias digitales de la comunidad universitaria.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-5">
                <a
                  href="#academias"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#6d28d9] px-6 py-3 text-sm font-semibold text-white transition-all hover:gap-3 hover:bg-[#5b21b6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] focus-visible:ring-offset-2 sm:px-7 sm:py-3.5"
                >
                  Explorar academias
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
              </div>
            </div>

            {/* Tarjeta flotante de stats */}
            <div className="grid grid-cols-2 gap-3 lg:block lg:gap-0">
              <div className="rounded-2xl border border-[#d8c7ff] bg-white/80 p-4 shadow-sm backdrop-blur-md sm:p-6 lg:rounded-2xl">
                <p className="text-2xl font-semibold text-[#241242] sm:text-4xl">
                  {CERTIFICATIONS_COUNT}
                </p>
                <p className="mt-1 text-xs leading-5 text-[#4b3b6b]/80 sm:text-sm">
                  certificaciones internacionales activas este semestre
                </p>
                <div className="mt-5 hidden h-px w-full bg-[#d8c7ff] lg:block" />
                <div className="mt-5 hidden lg:block">
                  <p className="text-4xl font-semibold text-[#241242]">
                    {INDUSTRY_RECOGNITION}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-[#4b3b6b]/80">
                    formación reconocida por la industria
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-[#d8c7ff] bg-white/80 p-4 shadow-sm backdrop-blur-md sm:p-6 lg:hidden">
                <p className="text-2xl font-semibold text-[#241242] sm:text-4xl">
                  {INDUSTRY_RECOGNITION}
                </p>
                <p className="mt-1 text-xs leading-5 text-[#4b3b6b]/80 sm:text-sm">
                  formación reconocida por la industria
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="hidden justify-center pb-8 sm:flex">
          <a
            href="#academias"
            aria-label="Desplazarse hacia abajo"
            className="flex flex-col items-center gap-2 text-[#4b3b6b]/70 transition-colors hover:text-[#241242] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] focus-visible:ring-offset-2"
          >
            <span className="text-[11px] uppercase tracking-[0.2em]">
              Descubre más
            </span>
            <span className="h-8 w-px animate-pulse bg-[#4b3b6b]/40" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;