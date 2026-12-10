import { cn } from "@/utils/cn";
import { clearHash } from "@/utils/url";
import logoUrl from "@/assets/logo.png";

/**
 * Logo SistersCandles — wierna rekonstrukcja podanego logo:
 * słoik-świeca (line-art: zakrętka z panelem, płomień, knot) +
 * kaligraficzny napis „SistersCandles” (Great Vibes) +
 * hasło „naturalne świece sojowe”. Inline SVG → ostre w każdym rozmiarze
 * i w pełni osadzone w single-file build (czcionki z dokumentu).
 */

function JarDrawing({ animated = false }: { animated?: boolean }) {
  return (
    <g
      transform="translate(60,40)"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* płomień */}
      <g className={cn(animated && "origin-[100px_95px] animate-flicker")}>
        <path d="M100 8 C111 34 114 58 100 95 C86 58 89 34 100 8 Z" />
        <path d="M100 55 C106 68 107 80 100 88 C93 80 94 68 100 55 Z" strokeWidth="2.4" />
      </g>
      {/* knot */}
      <path d="M100 95 L100 107" strokeWidth="2.6" />
      <circle cx="100" cy="113" r="6" strokeWidth="2.6" />
      {/* zakrętka: zewnętrzna elipsa + panel + pierścienie gwintu */}
      <ellipse cx="100" cy="128" rx="66" ry="14" />
      <ellipse cx="100" cy="128" rx="44" ry="9" strokeWidth="2.4" />
      <path d="M34 128 L34 150 A66 14 0 0 0 166 150 L166 128" />
      <path d="M34 137 A66 14 0 0 0 166 137" strokeWidth="2.4" />
      <path d="M34 144 A66 14 0 0 0 166 144" strokeWidth="2.4" />
      {/* szyjka i słoik */}
      <path d="M48 164 L152 164 L152 176 C152 190 174 196 174 212 L174 326 C174 354 157 370 128 370 L72 370 C43 370 26 354 26 326 L26 212 C26 196 48 190 48 176 Z" />
      {/* refleksy szkła */}
      <path d="M40 222 C37 252 37 292 40 320" strokeWidth="2.3" opacity="0.55" />
      <path d="M52 348 C76 357 124 357 148 348" strokeWidth="2.3" opacity="0.55" />
    </g>
  );
}

/** Sam słoik ze świecą (znaczek marki). */
export function JarMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="18 0 164 380" className={className} aria-hidden="true">
      <JarDrawing animated={animated} />
    </svg>
  );
}

export default function Logo({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <img
      src={logoUrl}
      alt="SistersCandles — naturalne świece sojowe"
      width={959}
      height={369}
      className={cn("h-auto select-none", dark && "invert", className)}
      draggable={false}
    />
  );
}

/** Logo jako link: klik przewija stronę na samą górę. */
export function LogoLink({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <a
      href="#"
      aria-label="SistersCandles — początek strony"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        clearHash();
      }}
      className="inline-block"
    >
      <Logo className={className} dark={dark} />
    </a>
  );
}
