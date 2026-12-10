import { INSTAGRAM_POSTS, SOCIALS } from "@/data";
import { Reveal } from "@/hooks";
import { InstagramIcon } from "./Navbar";

export default function InstagramFeed() {
  return (
    <section className="border-t border-cocoa/15 bg-sand/70 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="font-serif text-sm italic text-cocoa">08</span>
                <span className="h-px w-10 bg-cocoa/35" />
                <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-cocoa">Instagram</p>
              </div>
              <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">
                Codzienność <em className="italic text-cocoa">@sisterscandles__</em>
              </h2>
            </div>
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-full bg-cocoa px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-cream transition-all hover:scale-[1.04] hover:bg-espresso"
            >
              <InstagramIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              Obserwuj nas
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((src, i) => (
            <Reveal key={src} delay={i * 80}>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden rounded-2xl border border-cocoa/15 bg-cream"
              >
                <img
                  src={src}
                  alt={`Post z Instagrama SistersCandles ${i + 1}`}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-[1.1s] group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-espresso/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="h-7 w-7 text-cream" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
