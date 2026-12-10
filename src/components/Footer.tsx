import { LogoLink } from "./Logo";
import { SOCIALS } from "@/data";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./Navbar";

const NAV = [
  { href: "#oferta", label: "Oferta" },
  { href: "#kolekcje", label: "Kolekcja świąteczna" },
  { href: "#zamowienia", label: "Zamówienia" },
  { href: "#o-nas", label: "O nas" },
  { href: "#soja", label: "Wosk sojowy" },
  { href: "#pielegnacja", label: "Pielęgnacja" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/15 bg-sand text-ink">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="flex flex-col items-center text-center">
          <LogoLink className="w-72 md:w-[26rem]" />
          <p className="mt-4 font-script text-3xl text-cocoa md:text-4xl">
            Świece, które tworzą wyjątkowe chwile ♥
          </p>
          <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-ink-soft">
            Naturalne świece sojowe, ręcznie robione przez dwie siostry. Zapal świecę — i poczuj, że jesteś
            w domu.
          </p>
          <p className="mt-6 text-sm font-light text-ink-soft">
            <a href={`tel:${SOCIALS.phoneHref}`} className="hover:text-cocoa">{SOCIALS.phone}</a>
            <span className="mx-3 text-cocoa">♥</span>
            <a href={`mailto:${SOCIALS.email}`} className="hover:text-cocoa">{SOCIALS.email}</a>
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/30 bg-cream/60 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={SOCIALS.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/30 bg-cream/60 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={SOCIALS.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/30 bg-cream/60 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-cocoa/15 py-7">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.65rem] font-light uppercase tracking-[0.3em] text-ink-soft transition-colors hover:text-cocoa"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[0.65rem] font-light uppercase tracking-[0.25em] text-muted md:flex-row">
          <p>© {new Date().getFullYear()} SistersCandles — naturalne świece sojowe</p>
          <p>
            handmade with <span className="text-cocoa">♥</span> in Poland
            <a href="#admin" className="ml-4 opacity-40 transition-opacity hover:opacity-100" aria-label="Panel administratora">
              Panel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
