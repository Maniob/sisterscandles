import { useCallback, useEffect, useState } from "react";
import { BOXES_PREMIUM, BOXES_SMALL, FIGURES, GLASS, MINIS, type Item } from "@/data";

export type GroupId = "boxy-premium" | "boxy-small" | "glass" | "figures" | "minis";

export const GROUP_META: { id: GroupId; label: string; tab: "boxy" | "szklo" | "figurki"; title: string }[] = [
  { id: "boxy-premium", label: "Boxy prezentowe — duże (50–85 zł)", tab: "boxy", title: "Eleganckie boxy z okienkiem" },
  { id: "boxy-small", label: "Boxy prezentowe — mniejsze (25–38 zł)", tab: "boxy", title: "Boxy z okienkiem — mniejsze" },
  { id: "glass", label: "Szkło i kompozycje", tab: "szklo", title: "Świece w szkle i kompozycje premium" },
  { id: "figures", label: "Świece wolnostojące i figurki", tab: "figurki", title: "Świece wolnostojące i figurki" },
  { id: "minis", label: "Drobne upominki", tab: "figurki", title: "Drobne upominki" },
];

export const BASE: Record<GroupId, Item[]> = {
  "boxy-premium": BOXES_PREMIUM,
  "boxy-small": BOXES_SMALL,
  glass: GLASS,
  figures: FIGURES,
  minis: MINIS,
};

export type Override = Partial<Pick<Item, "name" | "sub" | "desc" | "price" | "priceLabel" | "img">> & { hidden?: boolean };
export type Added = Item & { group: GroupId; top?: boolean; hidden?: boolean };
export type Remote = { added: Added[]; overrides: Record<string, Override> };
export type Row = Item & { builtin: boolean; hidden?: boolean; group: GroupId; top?: boolean };

export const EMPTY: Remote = { added: [], overrides: {} };

/** Łączy wbudowany katalog z danymi z panelu (zmiany cen/tekstów, ukryte, nowe produkty). */
export function mergeCatalog(remote: Remote, includeHidden = false): Record<GroupId, Row[]> {
  const out = {} as Record<GroupId, Row[]>;
  for (const g of GROUP_META) {
    const base: Row[] = BASE[g.id].map((it) => {
      const o = remote.overrides[it.id] ?? {};
      const row: Row = { ...it, ...stripUndefined(o), builtin: true, group: g.id, hidden: o.hidden };
      if (o.price !== undefined && !it.options) row.priceLabel = o.priceLabel || undefined;
      if (o.priceLabel !== undefined && !it.options) row.priceLabel = o.priceLabel || undefined;
      return row;
    });
    const added: Row[] = remote.added
      .filter((a) => a.group === g.id)
      .map((a) => ({ ...a, builtin: false }));
    const top = added.filter((a) => a.top);
    const rest = added.filter((a) => !a.top);
    const all = [...top, ...base, ...rest];
    out[g.id] = includeHidden ? all : all.filter((r) => !r.hidden);
  }
  return out;
}

function stripUndefined<T extends object>(o: T): Partial<T> {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;
}

/** Pobiera dane dodane w panelu. Gdy API jest niedostępne (np. otwarcie pliku lokalnie), strona działa na wbudowanym katalogu. */
export function useRemoteCatalog() {
  const [remote, setRemote] = useState<Remote>(EMPTY);
  const reload = useCallback(async () => {
    try {
      const r = await fetch("/api/catalog", { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      if (d && Array.isArray(d.added) && d.overrides) setRemote(d as Remote);
    } catch {
      /* brak API — katalog wbudowany */
    }
  }, []);
  useEffect(() => {
    reload();
  }, [reload]);
  return { remote, setRemote, reload };
}
