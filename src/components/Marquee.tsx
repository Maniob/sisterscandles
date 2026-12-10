const ITEMS = [
  "100% wosk sojowy",
  "ręcznie robione",
  "zestawy prezentowe",
  "wegańskie",
  "bez parafiny",
  "ekologiczne opakowanie",
  "wysyłka InPost",
  "made in Poland",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-caramel/30 bg-cocoa py-4 text-cream">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8" aria-hidden={half === 1}>
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 text-[0.7rem] font-light uppercase tracking-[0.35em]">
                {item}
                <span className="text-clay/70">♥</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
