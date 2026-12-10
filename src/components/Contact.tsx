import { FormEvent, useState } from "react";
import { IMG, SOCIALS } from "@/data";
import { Reveal } from "@/hooks";
import { FacebookIcon, InstagramIcon, PhoneIcon, TikTokIcon } from "./Navbar";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().length > 3 && email.includes("@")) setSent(true);
  };

  return (
    <section id="kontakt" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-serif text-sm italic text-cocoa">09</span>
              <span className="h-px w-10 bg-cocoa/35" />
              <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-cocoa">Kontakt</p>
            </div>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">
              Masz pytanie? <em className="italic text-cocoa">Napisz do nas</em>
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] font-light leading-relaxed text-ink-soft">
              Zamówienia, personalizacje, współprace i pytania o zapachy — odpowiadamy zazwyczaj w ciągu
              kilku godzin. Najszybciej przez Instagram, Messenger lub telefonicznie.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-9 space-y-4">
              <li>
                <a
                  href={SOCIALS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-cocoa/15 bg-sand/40 px-5 py-4 transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
                >
                  <InstagramIcon className="h-5 w-5 text-cocoa transition-colors group-hover:text-cream" />
                  <span className="text-sm font-light tracking-wide">{SOCIALS.handle}</span>
                  <span className="ml-auto text-[0.6rem] uppercase tracking-[0.25em] opacity-60">Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="{SOCIALS.tiktok}"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-cocoa/15 bg-sand/40 px-5 py-4 transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
                >
                  <TikTokIcon className="h-5 w-5 text-cocoa transition-colors group-hover:text-cream" />
                  <span className="text-sm font-light tracking-wide">{SOCIALS.handle}</span>
                  <span className="ml-auto text-[0.6rem] uppercase tracking-[0.25em] opacity-60">TikTok</span>
                </a>
              </li>
              <li>
                <a
                  href={SOCIALS.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-cocoa/15 bg-sand/40 px-5 py-4 transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
                >
                  <FacebookIcon className="h-5 w-5 text-cocoa transition-colors group-hover:text-cream" />
                  <span className="text-sm font-light tracking-wide">SistersCandles - Świece Sojowe</span>
                  <span className="ml-auto text-[0.6rem] uppercase tracking-[0.25em] opacity-60">Messenger</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SOCIALS.phoneHref}`}
                  
                  className="group flex items-center gap-4 rounded-2xl border border-cocoa/15 bg-sand/40 px-5 py-4 transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
                >
                  <PhoneIcon className="h-5 w-5 text-cocoa transition-colors group-hover:text-cream" />
                  <span className="text-sm font-light tracking-wide">{SOCIALS.phone}</span>
                  <span className="ml-auto text-[0.6rem] uppercase tracking-[0.25em] opacity-60">Telefon</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SOCIALS.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-cocoa/15 bg-sand/40 px-5 py-4 transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5 text-cocoa transition-colors group-hover:text-cream">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                    <path d="m4.5 7.5 7.5 5.5 7.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm font-light tracking-wide">{SOCIALS.email}</span>
                  <span className="ml-auto text-[0.6rem] uppercase tracking-[0.25em] opacity-60">E-mail</span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-10 rounded-[1.75rem] border border-caramel/25 bg-espresso p-7 text-cream md:p-8">
              <p className="font-serif text-2xl font-light">Zapisz się do newslettera</p>
              <p className="mt-2 text-[0.8rem] font-light text-cream/70">
                Nowe zapachy, promocje i kulisy pracy sióstr — raz w miesiącu, bez spamu.
              </p>
              {sent ? (
                <p className="mt-5 rounded-xl border border-caramel/35 bg-cocoa/35 px-5 py-4 text-sm font-light">
                  ♥ Dziękujemy! Jesteś na liście — do zobaczenia w skrzynce.
                </p>
              ) : (
                <form onSubmit={submit} className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Twój adres e-mail"
                    className="w-full flex-1 rounded-full border border-caramel/35 bg-transparent px-5 py-3 text-sm font-light text-cream placeholder:text-cream/45 focus:border-clay focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-clay px-7 py-3 text-[0.65rem] font-medium uppercase tracking-[0.25em] text-ink transition-all hover:scale-[1.04] hover:bg-cream"
                  >
                    Zapisz się
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-cocoa/15 bg-sand">
            <img
              src={IMG.contact}
              alt="Misa szklana „Wesołych Świąt” — świeca SistersCandles"
              loading="lazy"
              className="aspect-[1/1] w-full object-cover transition-transform duration-[1.4s] hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 left-1/2 w-max max-w-[92%] -translate-x-1/2 rounded-2xl border border-cocoa/15 bg-cream px-6 py-4 text-center shadow-[0_14px_35px_-12px_rgba(58,43,34,0.22)]">
            <p className="font-script text-3xl leading-none text-ink">
              do zobaczenia! <span className="text-cocoa">♥</span>
            </p>
            <p className="mt-1 text-[0.58rem] font-light uppercase tracking-[0.3em] text-cocoa">w świetle świec</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
