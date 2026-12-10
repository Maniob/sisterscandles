import type { ReactNode } from "react";
import { Reveal } from "@/hooks";

export default function SectionHead({
  n,
  eyebrow,
  title,
  text,
}: {
  n: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-4">
            <span className="font-serif text-sm italic text-cocoa">{n}</span>
            <span className="h-px w-10 bg-cocoa/35" />
            <p className="text-[0.68rem] font-light uppercase tracking-[0.4em] text-cocoa">{eyebrow}</p>
          </div>
          <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-6xl">{title}</h2>
        </div>
        {text && <p className="max-w-sm text-sm font-light leading-relaxed text-ink-soft">{text}</p>}
      </div>
    </Reveal>
  );
}
