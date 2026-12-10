import { TESTIMONIALS } from "@/data";
import { Reveal } from "@/hooks";

export default function Testimonials() {
  return (
    <section id="opinie" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="font-serif text-sm italic text-cocoa">07</span>
            <span className="h-px w-10 bg-cocoa/35" />
            <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-cocoa">Opinie</p>
            <span className="h-px w-10 bg-cocoa/35" />
          </div>
          <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">
            Pokochali je <em className="italic text-cocoa">Wasze domy</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 130}>
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-cocoa/15 bg-sand/55 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:bg-sand hover:shadow-[0_24px_50px_-24px_rgba(140,104,79,0.28)]">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-6xl font-light leading-none text-cocoa/25">„</span>
                  <span className="text-xs tracking-[0.2em] text-cocoa" aria-label="5 na 5 gwiazdek">
                    ★★★★★
                  </span>
                </div>
                <blockquote className="mt-2 flex-1 text-[0.95rem] font-light leading-relaxed text-ink-soft">
                  {t.text}
                </blockquote>
                <figcaption className="mt-6 border-t border-cocoa/15 pt-4">
                  <p className="font-serif text-lg font-medium italic text-ink">{t.name}</p>
                  <p className="mt-0.5 text-[0.65rem] font-light uppercase tracking-[0.25em] text-muted">{t.city}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
