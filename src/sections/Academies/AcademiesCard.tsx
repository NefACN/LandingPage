import { useId, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { generateId } from "../Academies/academiesData";

type Brand = {
  primary: string;
  light: string;
};

type AcademyCardProps = {
  name: string;
  logoUrl?: string;
  brand?: Brand;
  isVisible?: boolean;
  delayMs?: number;
};

const DEFAULT_BRAND: Brand = { primary: "#5e548e", light: "#f3effc" };

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function AcademyCard({
  name,
  logoUrl,
  brand = DEFAULT_BRAND,
  isVisible = true,
  delayMs = 0,
}: AcademyCardProps) {
  const [imgError, setImgError] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase();
  const showLogo = Boolean(logoUrl) && !imgError;

  const uid = useId().replace(/:/g, "");
  const floatAnim = `float-${uid}`;
  const glowAnim = `glow-${uid}`;

  const cardStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0)" : "translateY(18px)",
    transition: `opacity 0.6s ease-out ${delayMs}ms, transform 0.6s ease-out ${delayMs}ms`,
    "--brand-primary": brand.primary,
    "--brand-light": brand.light,
    "--brand-shadow": hexToRgba(brand.primary, 0.35),
    "--brand-glow": hexToRgba(brand.primary, 0.55),
    "--brand-glow-soft": hexToRgba(brand.primary, 0.18),
  } as CSSProperties;

  return (
    <article
      className="group relative flex w-full flex-shrink-0 snap-center flex-col items-center overflow-hidden rounded-2xl border border-[#e7e1f2]/70 bg-white/70 px-6 py-8 text-center backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--brand-primary)] hover:bg-white hover:shadow-[0_16px_40px_-12px_var(--brand-shadow)]"
      style={cardStyle}
    >
      <style>{`
        @keyframes ${floatAnim} {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes ${glowAnim} {
          0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.25); }
        }
      `}</style>

      {/* Fondo con tinte de marca, más presente que antes */}
      <span
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(120% 100% at 50% 0%, var(--brand-glow-soft), transparent 70%)`,
        }}
      />

      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: "var(--brand-primary)" }}
      />

      <div className="relative flex h-32 w-32 items-center justify-center">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          style={{
            backgroundColor: "var(--brand-glow)",
            animation: `${glowAnim} 3.5s ease-in-out infinite`,
          }}
        />

        {showLogo ? (
          <img
            src={logoUrl}
            alt={`Logo de ${name}`}
            className="relative h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-110"
            style={{
              animation: `${floatAnim} 4s ease-in-out infinite`,
              filter: `drop-shadow(0 8px 14px var(--brand-shadow))`,
            }}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span
            className="relative text-4xl font-bold"
            style={{
              color: "var(--brand-primary)",
              animation: `${floatAnim} 4s ease-in-out infinite`,
            }}
          >
            {initial} 
          </span>
        )}
      </div>

      <h3 className="relative mt-5 text-lg font-semibold text-[#231942]">{name}</h3>

      <Link
        to={`/convenios#${generateId(name)}`}
        className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5c5470] transition-colors hover:text-[var(--brand-primary)]"
      >
        Conocer más
        <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
      </Link>
    </article>
  );
}
export default AcademyCard;