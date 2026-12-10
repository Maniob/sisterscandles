import { useState } from "react";
import { LogoLink } from "./Logo";
import { SOCIALS } from "@/data";
import { useScrolled } from "@/hooks";
import { cn } from "@/utils/cn";

const LINKS = [
  { href: "#oferta", label: "Oferta" },
  { href: "#kolekcje", label: "Święta" },
  { href: "#zamowienia", label: "Zamówienia" },
  { href: "#o-nas", label: "O nas" },
  { href: "#soja", label: "Wosk sojowy" },
  { href: "#pielegnacja", label: "Pielęgnacja" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.2h2.42l.36-2.8H13.5V9.2c0-.81.23-1.36 1.39-1.36h1.49V5.35c-.26-.03-1.14-.11-2.17-.11-2.15 0-3.62 1.31-3.62 3.72V11H8.2v2.8h2.39V21h2.91Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3a7.1 7.1 0 0 1-4-1.3v6.1c0 3.2-2.5 5.6-5.6 5.6S5.4 18.1 5.4 15s2.6-5.7 5.9-5.5v3.1c-1.5-.3-2.8.8-2.8 2.4 0 1.4 1.1 2.5 2.5 2.5s2.6-1.1 2.6-2.7V3h3Z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M5 4h3.2l1.5 4-2 1.3a11 11 0 0 0 5 5L14 12.3l4 1.5V17a2 2 0 0 1-2 2A12 12 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
    </svg>
  );
}

export { FacebookIcon, InstagramIcon, TikTokIcon, PhoneIcon };

export default function Navbar({
  cartCount,
  cartTotal,
  cartItems,
  onClearCart,
}: {
  cartCount: number;
  cartTotal: number;
  cartItems: { name: string; price: number; qty: number }[];
  onClearCart: () => void;
}) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyOrder = async () => {
    const lines = cartItems.map((i) => `• ${i.name} × ${i.qty} — ${i.price * i.qty} zł`);
    const text = `Dzień dobry, chciał(a)bym zamówić:\n${lines.join("\n")}\nRazem: ${cartTotal} zł`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* schowek niedostępny */
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-cocoa/15 bg-cream/92 shadow-[0_8px_30px_rgba(58,43,34,0.06)] backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <LogoLink className="w-40 md:w-48" />

        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative whitespace-nowrap text-[0.66rem] font-light uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-cocoa xl:text-[0.7rem] xl:tracking-[0.2em]"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-cocoa transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={SOCIALS.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-cocoa/25 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream sm:flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={SOCIALS.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-cocoa/25 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream sm:flex"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
          <a
            href={SOCIALS.tiktok}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-cocoa/25 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream sm:flex"
          >
            <TikTokIcon className="h-4 w-4" />
          </a>

          {/* cart */}
          <div className="relative">
            <button
              onClick={() => setCartOpen((v) => !v)}
              aria-label="Koszyk"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cocoa/25 text-ink transition-all hover:border-cocoa hover:bg-cocoa hover:text-cream"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
                <path d="M5.5 8h13l-1.1 11.2a1.8 1.8 0 0 1-1.8 1.6H8.4a1.8 1.8 0 0 1-1.8-1.6L5.5 8Z" strokeLinejoin="round" />
                <path d="M8.8 10V6.8a3.2 3.2 0 0 1 6.4 0V10" strokeLinecap="round" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cocoa px-1 text-[0.6rem] font-medium text-cream">
                  {cartCount}
                </span>
              )}
            </button>

            {cartOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-2xl border border-cocoa/20 bg-cream p-5 shadow-[0_20px_50px_-15px_rgba(58,43,34,0.22)]">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.25em] text-ink">Twój koszyk</p>
                  {cartItems.length > 0 && (
                    <button onClick={onClearCart} className="text-[0.65rem] uppercase tracking-widest text-cocoa underline-offset-2 hover:underline">
                      wyczyść
                    </button>
                  )}
                </div>
                {cartItems.length === 0 ? (
                  <p className="py-4 text-center text-sm font-light text-muted">Koszyk jest pusty ♥</p>
                ) : (
                  <>
                    <ul className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                      {cartItems.map((i) => (
                        <li key={i.name} className="flex items-center justify-between gap-3 text-sm">
                          <span className="font-light">
                            {i.name} <span className="text-muted">× {i.qty}</span>
                          </span>
                          <span className="shrink-0 text-cocoa">{i.price * i.qty} zł</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center justify-between border-t border-cocoa/15 pt-3 text-sm font-medium">
                      <span>Razem</span>
                      <span>{cartTotal} zł</span>
                    </div>
                    <p className="mt-2 text-[0.68rem] font-light leading-relaxed text-muted">
                      Zamówienia przyjmujemy przez wiadomość prywatną na Instagramie lub Facebooku. Płatność: przelew lub BLIK, wysyłka InPost, realizacja 3–5 dni roboczych.
                    </p>
                    <button
                      onClick={copyOrder}
                      className="mt-3 w-full rounded-full border border-cocoa/40 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-cocoa hover:text-cream"
                    >
                      {copied ? "Skopiowano ♥" : "Skopiuj treść zamówienia"}
                    </button>
                    <div className="mt-2 flex gap-2">
                      <a
                        href={SOCIALS.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 rounded-full bg-espresso py-2 text-center text-[0.65rem] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cocoa"
                      >
                        Instagram
                      </a>
                      <a
                        href={SOCIALS.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 rounded-full border border-cocoa/40 py-2 text-center text-[0.65rem] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-cocoa hover:text-cream"
                      >
                        Facebook
                      </a>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* mobile burger */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-cocoa/25 lg:hidden"
          >
            <span className={cn("h-px w-4 bg-ink transition-transform", open && "translate-y-[3.5px] rotate-45")} />
            <span className={cn("h-px w-4 bg-ink transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-b border-cocoa/15 bg-cream/95 backdrop-blur-md transition-all duration-500 lg:hidden",
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-cocoa/10 py-2.5 text-xs font-light uppercase tracking-[0.25em] text-ink-soft last:border-0"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-3">
            <LogoLink className="w-40" />
          </div>
        </nav>
      </div>
    </header>
  );
}
