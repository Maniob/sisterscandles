import { RULES, SOCIALS } from "@/data";
import { Reveal } from "@/hooks";
import SectionHead from "./SectionHead";

export default function Orders() {
  return (
    <section id="zamowienia" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          n="03"
          eyebrow="Zasady współpracy i wysyłka"
          title={
            <>
              Regulamin <em className="italic text-cocoa">zakupów</em>
            </>
          }
          text="Zamówienia przyjmujemy przez wiadomość prywatną. Płatność przelewem lub BLIK, wysyłka InPost, realizacja 3–5 dni roboczych."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {RULES.map((r, i) => (
            <Reveal key={r.n} delay={(i % 2) * 100}>
              <div className="flex h-full gap-5 rounded-[1.5rem] border border-cocoa/15 bg-sand/50 p-6 md:p-7">
                <span className="font-serif text-4xl font-light italic leading-none text-cocoa">{r.n}.</span>
                <div>
                  <h3 className="text-[0.78rem] font-medium uppercase tracking-[0.2em] text-ink">{r.title}</h3>
                  <p className="mt-2 text-[0.88rem] font-light leading-relaxed text-ink-soft">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-espresso px-8 py-8 text-cream md:px-12">
            <div>
              <p className="font-serif text-3xl font-light">Dziękujemy, że jesteś z nami!</p>
              <p className="mt-2 max-w-xl text-[0.85rem] font-light leading-relaxed text-cream/75">
                Świece, które tworzą wyjątkowe chwile · Zamówienia i pytania przez wiadomość prywatną · Wysyłka InPost ·
                Płatność: przelew tradycyjny lub BLIK · Realizacja 3–5 dni roboczych.
              </p>
            </div>
            <div className="flex gap-3">
              <a href={SOCIALS.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-cream/40 px-6 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.22em] transition-colors hover:bg-cream hover:text-espresso">
                Instagram
              </a>
              <a href={SOCIALS.facebook} target="_blank" rel="noreferrer" className="rounded-full border border-cream/40 px-6 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.22em] transition-colors hover:bg-cream hover:text-espresso">
                Facebook
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
