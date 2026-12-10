import { BENEFITS, IMG } from "@/data";
import { Reveal } from "@/hooks";

function Icon({ name, className }: { name: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (name) {
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M5 19C5 9 12 4.5 20 4.5c0 8-4.5 15-14.5 14.5" />
          <path d="M5 19c3-5 6.5-8.5 11-10.5" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M7 18a4.5 4.5 0 1 1 .6-8.96A5.5 5.5 0 0 1 18.3 11 3.75 3.75 0 0 1 17.5 18H7Z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20s-7.5-4.6-7.5-10A4.4 4.4 0 0 1 12 7.3 4.4 4.4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3.5 19 6v5.5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6l7-2.5Z" />
          <path d="m9 12 2.2 2.2L15.5 10" />
        </svg>
      );
    case "recycle":
      return (
        <svg {...common}>
          <path d="M7 9 9.5 4.8a1.6 1.6 0 0 1 2.8 0L14 7.5" />
          <path d="m14 7.5 2.6-2.7" />
          <path d="M19.5 13.5 17 18.2a1.6 1.6 0 0 1-2.8 0L12.5 15.5" />
          <path d="m12.5 15.5-2.6 2.7" />
          <path d="M4.5 13.5 7 9" />
        </svg>
      );
    default:
      return null;
  }
}

export default function WhySoy() {
  return (
    <section id="soja" className="scroll-mt-24 bg-espresso py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-serif text-sm italic text-caramel">04</span>
              <span className="h-px w-10 bg-caramel/40" />
              <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-caramel">Dlaczego soja?</p>
            </div>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">
              Wosk sojowy — <em className="italic text-clay">świadomy wybór</em>
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] font-light leading-relaxed text-cream/75">
              Soja to odnawialne źródło — bez pestycydów i bez modyfikacji genetycznej. Wybierając świecę sojową,
              dbasz o swoje zdrowie, swoich bliskich i planetę. Nasze świece składają się z zaledwie trzech
              składników: wosku sojowego, kompozycji zapachowej i knota.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-caramel/25">
              <img
                src={IMG.why}
                alt="Świece sojowe SistersCandles"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover opacity-90 transition-transform duration-[1.4s] hover:scale-105 sm:aspect-[16/10] lg:aspect-[4/5]"
              />
            </div>
          </Reveal>
        </div>

        <ul>
          {BENEFITS.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 90}>
              <div className="group flex items-start gap-6 border-b border-caramel/20 py-7 first:pt-0 last:border-0">
                <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-caramel/45 text-clay transition-all duration-500 group-hover:bg-cream group-hover:text-espresso">
                  <Icon name={b.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-light md:text-[1.7rem]">{b.title}</h3>
                  <p className="mt-2 max-w-md text-sm font-light leading-relaxed text-cream/70">{b.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
