import { useCallback, useEffect, useState } from "react";

type Shot = { src: string; alt: string };

/** Powiększanie zdjęć: każde <img data-zoom> otwiera podgląd; strzałki przełączają zdjęcia z tej samej sekcji. */
export default function Lightbox() {
  const [shots, setShots] = useState<Shot[]>([]);
  const [i, setI] = useState(0);
  const open = shots.length > 0;

  const close = useCallback(() => setShots([]), []);
  const step = useCallback(
    (d: number) => setI((v) => (shots.length ? (v + d + shots.length) % shots.length : 0)),
    [shots.length]
  );

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || t.tagName !== "IMG" || !t.hasAttribute("data-zoom")) return;
      const scope = t.closest("section") ?? document;
      const imgs = Array.from(scope.querySelectorAll<HTMLImageElement>("img[data-zoom]"));
      const list = imgs.map((m) => ({ src: m.currentSrc || m.src, alt: m.alt }));
      setShots(list);
      setI(Math.max(0, imgs.indexOf(t as HTMLImageElement)));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  if (!open) return null;
  const cur = shots[i];
  const multi = shots.length > 1;
  const btn =
    "absolute flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-lg transition-all hover:scale-110 hover:bg-cream";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cur.alt}
      onClick={close}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm animate-[fadeIn_.25s_ease-out]"
    >
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}`}</style>
      <button onClick={close} aria-label="Zamknij" className={`${btn} right-4 top-4`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>
      {multi && (
        <>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Poprzednie zdjęcie" className={`${btn} left-3 top-1/2 -translate-y-1/2 md:left-6`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Następne zdjęcie" className={`${btn} right-3 top-1/2 -translate-y-1/2 md:right-6`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}
      <figure onClick={(e) => e.stopPropagation()} className="flex max-h-full flex-col items-center">
        <img
          src={cur.src}
          alt={cur.alt}
          style={{ width: "min(92vw, 900px)", maxHeight: "80vh" }}
          className="rounded-2xl bg-cream object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center font-serif text-lg text-cream">
          {cur.alt.replace(/ — SistersCandles$/, "")}
          {multi && <span className="ml-3 text-xs tracking-widest text-cream/60">{i + 1} / {shots.length}</span>}
        </figcaption>
      </figure>
    </div>
  );
}
