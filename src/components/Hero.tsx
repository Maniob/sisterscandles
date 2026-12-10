import { useEffect, useState } from "react";
import { HERO_SLIDES, SOCIALS } from "@/data";
import { Reveal } from "@/hooks";
import Logo, { JarMark } from "./Logo";
import { cn } from "@/utils/cn";

function Flame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 84" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="flameGrad" cx="50%" cy="68%" r="65%">
          <stop offset="0%" stopColor="#fff4d4" />
          <stop offset="45%" stopColor="#e8ba75" />
          <stop offset="100%" stopColor="#b87a46" stopOpacity="0.92" />
        </radialGradient>
      </defs>
      <g className="origin-[30px_66px] animate-flicker">
        <path d="M30 4 C 40 20, 44 30, 30 46 C 16 30, 20 20, 30 4 Z" fill="url(#flameGrad)" />
        <path d="M30 26 C 34 32, 34.5 38, 30 43 C 25.5 38, 26 32, 30 26 Z" fill="#fff7ed" opacity="0.9" />
      </g>
    </svg>
  );
}

function RotatingBadge({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-28 w-28 md:h-32 md:w-32", className)}>
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="circlePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ink text-[8.2px] font-light uppercase" style={{ letterSpacing: "2.6px" }}>
          <textPath href="#circlePath">naturalne świece sojowe • sisterscandles • handmade •</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <JarMark className="h-9 w-auto text-cocoa" animated />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      {/* soft warm silk background blobs */}
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-clay/80 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-sand blur-3xl" />
      {/* giant watermark */}
      <span className="text-stroke pointer-events-none absolute -top-6 right-0 hidden select-none font-serif text-[16rem] font-light italic leading-none lg:block">
        świeca
      </span>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pb-28">
        {/* left */}
        <div>
          <Reveal>
            <Logo className="w-64 sm:w-72 lg:w-80" />
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-cocoa/60" />
              <p className="flex items-center gap-2 text-[0.68rem] font-light uppercase tracking-[0.38em] text-cocoa">
                naturalny wosk sojowy <span aria-hidden="true">♥</span> handmade w Polsce
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 font-serif text-[3.4rem] font-light leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.6rem]">
              Małe płomienie,
              <br />
              <em className="font-normal italic text-cocoa">wielkie chwile.</em>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-md text-[0.95rem] font-light leading-relaxed text-ink-soft">
              Ręcznie robione świece sojowe z naturalnego wosku, drewnianym knotem i zapachami, które zostają w pamięci.
              Tworzone z miłością przez dwie siostry — dla Twojego domu.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#oferta"
                className="group relative overflow-hidden rounded-full bg-espresso px-8 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.25em] text-cream shadow-[0_12px_30px_-10px_rgba(58,43,34,0.45)] transition-all hover:scale-[1.03] hover:bg-cocoa"
              >
                <span className="relative z-10">Zobacz ofertę</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cocoa/35 bg-sand/50 px-8 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.25em] text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
              >
                Napisz do nas
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-cocoa/15 border-y border-cocoa/15">
              {[
                ["od 5 zł", "drobne upominki"],
                ["13", "gotowych boxów prezentowych"],
                ["100%", "naturalny wosk sojowy"],
              ].map(([v, l]) => (
                <div key={l} className="px-4 py-5 first:pl-0">
                  <p className="font-serif text-3xl font-light text-ink">{v}</p>
                  <p className="mt-1 text-[0.62rem] font-light uppercase tracking-[0.18em] text-muted">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* right */}
        <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-cocoa/15 bg-sand">
              <HeroSlides />
            </div>
            {/* flame on top */}
            <Flame className="absolute -top-12 left-1/2 h-20 w-14 -translate-x-1/2 drop-shadow-[0_0_18px_rgba(217,155,82,0.55)]" />

            {/* floating card */}
            <div className="absolute -left-4 top-16 rounded-2xl border border-cocoa/15 bg-cream/95 px-5 py-4 shadow-[0_14px_35px_-10px_rgba(58,43,34,0.18)] backdrop-blur-md md:-left-10">
              <p className="font-script text-2xl leading-none text-ink">od 25 zł</p>
              <p className="mt-1 text-[0.6rem] font-light uppercase tracking-[0.25em] text-cocoa">zestawy prezentowe ♥</p>
            </div>
            <div className="absolute -right-3 bottom-20 rounded-2xl border border-caramel/30 bg-cocoa px-5 py-4 text-cream shadow-[0_14px_35px_-10px_rgba(58,43,34,0.28)] md:-right-8">
              <p className="font-script text-2xl leading-none">100% soja</p>
              <p className="mt-1 text-[0.6rem] font-light uppercase tracking-[0.25em] text-cream/80">wegańskie ♥ eko</p>
            </div>

            <RotatingBadge className="absolute -bottom-8 -left-6 md:-left-10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HeroSlides() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (paused || reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 4500);
    return () => clearInterval(t);
  }, [paused, reduced]);

  return (
    <div
      className="relative aspect-[5/7] w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {HERO_SLIDES.map((s, n) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          aria-hidden={n !== i}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-in-out",
            n === i ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {HERO_SLIDES.map((s, n) => (
          <button
            key={s.src}
            onClick={() => setI(n)}
            aria-label={`Zdjęcie ${n + 1} z ${HERO_SLIDES.length}`}
            className={cn(
              "h-2 rounded-full transition-all duration-500",
              n === i ? "w-6 bg-cream" : "w-2 bg-cream/55 hover:bg-cream/80"
            )}
          />
        ))}
      </div>
    </div>
  );
}
