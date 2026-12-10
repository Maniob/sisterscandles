import { type Item } from "@/data";
import { Reveal } from "@/hooks";

export type AddFn = (p: { name: string; price: number }) => void;

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export default function ItemCard({ item, onAdd, index = 0 }: { item: Item; onAdd: AddFn; index?: number }) {
  const label = item.priceLabel ?? (item.price != null ? `${item.price} zł` : "");
  return (
    <Reveal as="article" delay={(index % 3) * 110} className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-cocoa/15 bg-sand shadow-[0_14px_35px_-22px_rgba(90,72,60,0.3)]">
        <img
          src={item.img || undefined}
          alt={`${item.name} — SistersCandles`}
          loading="lazy" data-zoom="1"
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        {label && (
          <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full bg-espresso/92 px-3.5 py-1.5 text-[0.7rem] font-medium tracking-wide text-cream shadow-sm">
            {label}
          </span>
        )}
        {!item.options && item.price != null && (
          <button
            onClick={() => onAdd({ name: item.name, price: item.price! })}
            aria-label={`Dodaj ${item.name} do koszyka`}
            className="absolute bottom-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-espresso shadow-lg transition-all duration-300 hover:scale-110 hover:bg-cocoa hover:text-cream active:scale-95"
          >
            <PlusIcon />
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col px-1">
        <h3 className="font-serif text-[1.4rem] font-medium leading-tight">{item.name}</h3>
        {item.sub && (
          <p className="mt-1.5 text-[0.68rem] font-medium uppercase leading-relaxed tracking-[0.14em] text-cocoa">{item.sub}</p>
        )}
        <p className="mt-2 text-[0.85rem] font-light leading-relaxed text-ink-soft">{item.desc}</p>

        {item.options && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.options.map((o) => (
              <button
                key={o.label}
                onClick={() => onAdd({ name: `${item.name} (${o.label.toLowerCase()})`, price: o.price })}
                className="flex items-center gap-2 rounded-full border border-cocoa/35 px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-cocoa hover:text-cream"
              >
                <span className="text-sm leading-none">+</span>
                {o.label} · {o.price} zł
              </button>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}
