import { KLASYCZNA, OFFER_NOTES, SOCIALS, YEAR_ROUND } from "@/data";
import { Reveal } from "@/hooks";
import SectionHead from "./SectionHead";
import type { AddFn } from "./ItemCard";

export default function Products({ onAdd }: { onAdd: AddFn }) {
  return (
    <section id="oferta" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          n="01"
          eyebrow="Oferta całoroczna & indywidualna"
          title={
            <>
              Więcej niż <em className="italic text-cocoa">tylko świece</em>
            </>
          }
          text="Candleboxy, bukiety, świece zalewane i wolnostojące oraz upominki na każdą okazję — ręcznie, z naturalnego wosku sojowego."
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {YEAR_ROUND.map((o, i) => (
            <Reveal key={o.id} delay={(i % 3) * 110} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-cocoa/15 bg-sand/50">
                <img src={o.img} alt={o.title} loading="lazy" data-zoom="1" className="aspect-[16/10] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-medium leading-tight">{o.title}</h3>
                  <p className="mt-2 flex-1 text-[0.85rem] font-light leading-relaxed text-ink-soft">{o.desc}</p>
                  <p className="mt-5 rounded-xl bg-clay/45 px-4 py-2.5 text-center text-[0.72rem] font-medium tracking-wide text-ink">
                    {o.prices}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Świeca Klasyczna */}
        <Reveal delay={100}>
          <article className="mt-10 grid overflow-hidden rounded-[2rem] border border-cocoa/15 bg-sand/50 md:grid-cols-[0.9fr_1.1fr]">
            <img src={KLASYCZNA.img} alt={KLASYCZNA.name} loading="lazy" data-zoom="1" className="aspect-[16/10] h-full w-full object-cover md:aspect-auto" />
            <div className="flex flex-col justify-center p-8 md:p-12">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-4xl font-light">{KLASYCZNA.name}</h3>
                  <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-cocoa">{KLASYCZNA.sub}</p>
                </div>
                <span className="shrink-0 rounded-full bg-espresso px-4 py-2 text-sm font-medium text-cream">
                  {KLASYCZNA.price} zł
                </span>
              </div>
              <p className="mt-5 max-w-md text-[0.95rem] font-light leading-relaxed text-ink-soft">{KLASYCZNA.desc}</p>
              <button
                onClick={() => onAdd({ name: KLASYCZNA.name, price: KLASYCZNA.price! })}
                className="mt-7 w-fit rounded-full bg-cocoa px-7 py-3 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-cream transition-all hover:scale-[1.03] hover:bg-espresso"
              >
                + Dodaj do koszyka
              </button>
            </div>
          </article>
        </Reveal>

        {/* notes */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {OFFER_NOTES.map((n, i) => (
            <Reveal key={n.title} delay={i * 100}>
              <div className="h-full rounded-[1.5rem] border border-cocoa/15 bg-sand/70 p-7">
                <h3 className="font-serif text-xl font-medium uppercase tracking-wide">{n.title}</h3>
                <p className="mt-3 text-[0.85rem] font-light leading-relaxed text-ink-soft">{n.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-4 rounded-[2rem] border border-cocoa/15 bg-sand/85 px-8 py-7 text-center">
            <p className="font-serif text-xl font-light italic md:text-2xl">
              Masz własny pomysł? Napisz do nas w wiadomości prywatnej <span className="text-cocoa">♥</span>
            </p>
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-cocoa px-6 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.25em] text-cream transition-colors hover:bg-espresso"
            >
              Instagram {SOCIALS.handle}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
