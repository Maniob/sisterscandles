import { useState } from "react";
import { CELLO, CUSTOM_SET, SOCIALS, type Item } from "@/data";
import type { GroupId } from "@/catalog";
import { Reveal } from "@/hooks";
import { cn } from "@/utils/cn";
import ItemCard, { type AddFn } from "./ItemCard";
import SectionHead from "./SectionHead";

type Group = { title: string; note?: string; items: Item[] };
type Tab = { id: string; label: string; groups: Group[] };
type Lists = Record<GroupId, Item[]>;

const prices = (items: Item[]) =>
  items.flatMap((i) => (i.options ? i.options.map((o) => o.price) : i.price != null ? [i.price] : []));

function range(items: Item[]) {
  const p = prices(items);
  if (!p.length) return undefined;
  const lo = Math.min(...p);
  const hi = Math.max(...p);
  return lo === hi ? `${lo} zł` : `${lo}–${hi} zł`;
}

function buildTabs(l: Lists): Tab[] {
  const g = (title: string, items: Item[]): Group => ({ title, note: range(items), items });
  return [
    {
      id: "boxy",
      label: "Boxy prezentowe",
      groups: [g("Eleganckie boxy z okienkiem", l["boxy-premium"]), g("Boxy z okienkiem — mniejsze", l["boxy-small"])],
    },
    { id: "szklo", label: "Szkło i kompozycje", groups: [g("Świece w szkle i kompozycje premium", l.glass)] },
    {
      id: "figurki",
      label: "Figurki i wolnostojące",
      groups: [g("Świece wolnostojące i figurki", l.figures), g("Drobne upominki", l.minis)],
    },
  ].map((t) => ({ ...t, groups: t.groups.filter((x) => x.items.length > 0) }));
}

export default function Collections({ onAdd, lists }: { onAdd: AddFn; lists: Lists }) {
  const TABS = buildTabs(lists);
  const [tab, setTab] = useState("boxy");
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];

  return (
    <section id="kolekcje" className="scroll-mt-24 border-y border-cocoa/15 bg-sand/70 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          n="02"
          eyebrow="Kolekcja świąteczna"
          title={
            <>
              Świece, które <em className="italic text-cocoa">robią prezent</em>
            </>
          }
          text="13 gotowych boxów z okienkiem i wstążką, świece w szkle, figurki wolnostojące i drobne upominki od 5 zł."
        />

        {/* tabs */}
        <Reveal delay={80}>
          <div role="tablist" className="mt-12 flex flex-wrap gap-3">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={t.id === active.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-full border px-6 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] transition-all",
                  active.id === t.id
                    ? "border-espresso bg-espresso text-cream shadow-md"
                    : "border-cocoa/30 text-ink-soft hover:border-cocoa hover:text-cocoa"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={active.id} className="mt-12 space-y-16">
          {active.groups.map((g) => (
            <div key={g.title}>
              <div className="mb-8 flex items-baseline gap-4 border-b border-cocoa/20 pb-3">
                <h3 className="font-serif text-3xl font-light">{g.title}</h3>
                {g.note && <span className="text-[0.7rem] font-medium uppercase tracking-[0.25em] text-cocoa">{g.note}</span>}
              </div>
              <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it, i) => (
                  <ItemCard key={it.id} item={it} onAdd={onAdd} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* własne zestawy */}
        {active.id === "boxy" && (
          <Reveal delay={100}>
            <article className="mt-16 grid overflow-hidden rounded-[2rem] border border-cocoa/15 bg-cream md:grid-cols-[0.8fr_1.2fr]">
              <img src={CUSTOM_SET.img} alt={CUSTOM_SET.title} loading="lazy" data-zoom="1" className="aspect-[4/3] h-full w-full object-cover md:aspect-auto" />
              <div className="flex flex-col justify-center p-8 md:p-12">
                <h3 className="font-serif text-3xl font-light md:text-4xl">{CUSTOM_SET.title}</h3>
                <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-cocoa">{CUSTOM_SET.sub}</p>
                <p className="mt-4 max-w-lg text-[0.92rem] font-light leading-relaxed text-ink-soft">{CUSTOM_SET.text}</p>
                <a
                  href={SOCIALS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-fit rounded-full border border-cocoa/40 px-6 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:bg-cocoa hover:text-cream"
                >
                  Napisz do nas
                </a>
              </div>
            </article>
          </Reveal>
        )}

        {/* celofan */}
        <Reveal delay={100}>
          <article className="mt-10 grid items-center gap-6 rounded-[2rem] border border-caramel/50 bg-cream p-6 md:grid-cols-[auto_1fr] md:gap-10 md:p-8">
            <div className="grid grid-cols-2 gap-4 md:w-[26rem]">
              {CELLO.imgs.map((src, i) => (
                <img key={i} src={src} alt={`${CELLO.title} ${i + 1}`} loading="lazy" data-zoom="1" className="aspect-[3/2] w-full rounded-2xl object-cover" />
              ))}
            </div>
            <div>
              <h3 className="font-serif text-3xl font-light">{CELLO.title}</h3>
              <p className="mt-3 max-w-xl text-[0.92rem] font-light leading-relaxed text-ink-soft">{CELLO.text}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
