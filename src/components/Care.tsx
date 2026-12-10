import { CARE_STEPS, IMG } from "@/data";
import { Reveal } from "@/hooks";

export default function Care() {
  return (
    <section id="pielegnacja" className="scroll-mt-24 border-y border-cocoa/15 bg-sand/70 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-serif text-sm italic text-cocoa">06</span>
              <span className="h-px w-10 bg-cocoa/35" />
              <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-cocoa">Pielęgnacja</p>
            </div>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">
              Jak dbać o <em className="italic text-cocoa">świecę sojową?</em>
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] font-light leading-relaxed text-ink-soft">
              Kilka prostych zasad sprawi, że świeca posłuży Ci do ostatniej kropli wosku — paliła się równomiernie,
              bezpiecznie i pachniała pełnią zapachu.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-10 hidden overflow-hidden rounded-[1.75rem] border border-cocoa/15 lg:block">
              <img
                src={IMG.care}
                alt="Świece i zapałki — pielęgnacja świec sojowych"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2">
          {CARE_STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 110}>
              <div className="group h-full rounded-[1.75rem] border border-cocoa/15 bg-cream p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-cocoa/50 hover:shadow-[0_20px_40px_-20px_rgba(140,104,79,0.28)]">
                <span className="font-serif text-5xl font-light italic text-cocoa/25 transition-colors duration-500 group-hover:text-cocoa/60">
                  {s.n}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium">{s.title}</h3>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-ink-soft">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
