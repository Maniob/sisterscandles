import { IMG, SOCIALS } from "@/data";
import { Reveal } from "@/hooks";

export default function About() {
  return (
    <section id="o-nas" className="scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        {/* images collage */}
        <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-cocoa/15 bg-sand">
            <img
              src={IMG.aboutMain}
              alt="Ręcznie pakowane zestawy prezentowe SistersCandles"
              loading="lazy"
              className="aspect-[7/8] w-full object-cover transition-transform duration-[1.4s] hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-10 -right-4 w-40 overflow-hidden rounded-[1.5rem] border-4 border-cream shadow-xl md:-right-10 md:w-56">
            <img
              src={IMG.aboutSmall}
              alt="Świece pakowane w celofan ze wstążką"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -left-4 top-10 rounded-full border border-cocoa/15 bg-cream/95 px-5 py-3 shadow-[0_14px_35px_-12px_rgba(58,43,34,0.2)] backdrop-blur md:-left-8">
            <p className="font-script text-2xl leading-none text-ink">
              od serca <span className="text-cocoa">♥</span>
            </p>
            <p className="mt-1 text-[0.55rem] font-light uppercase tracking-[0.3em] text-muted">dwie siostry</p>
          </div>
        </Reveal>

        {/* text */}
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-serif text-sm italic text-cocoa">05</span>
              <span className="h-px w-10 bg-cocoa/35" />
              <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-cocoa">O nas</p>
            </div>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">
              Tworzymy z pasją <em className="italic text-cocoa">♥</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 max-w-lg text-[0.95rem] font-light leading-relaxed text-ink-soft">
              SistersCandles narodziło się przy kuchennym stole — z rozmowy dwóch sióstr, które od zawsze wierzyły,
              że najpiękniejsze rzeczy powstają własnymi rękami. Każdą świecę lejemy osobiście, wybieramy
              najwyższej jakości naturalny wosk sojowy i kompozycje zapachowe, które same testujemy przez tygodnie.
            </p>
            <p className="mt-4 max-w-lg text-[0.95rem] font-light leading-relaxed text-ink-soft">
              Nasze świece to małe rytuały: poranna kawa, wieczorna kąpiel, romantyczna kolacja czy spokojna
              niedziela z książką. Wierzymy, że zapach potrafi zmienić zwykły dzień w wyjątkowy.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 grid max-w-lg grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cocoa/15 bg-cocoa/15 sm:grid-cols-4">
              {[
                ["3", "składniki"],
                ["100%", "eko wosk"],
                ["0", "parafiny"],
                ["♥", "z miłością"],
              ].map(([v, l]) => (
                <div key={l} className="bg-cream px-4 py-5 text-center">
                  <p className="font-serif text-2xl font-light text-cocoa">{v}</p>
                  <p className="mt-1 text-[0.58rem] font-light uppercase tracking-[0.2em] text-muted">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <p className="font-script text-5xl text-ink">SistersCandles</p>
              <a
                href={SOCIALS.facebook}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cocoa/35 bg-sand/50 px-7 py-3 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
              >
                Poznaj nas na Facebooku
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
