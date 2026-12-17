import type { ReactNode } from "react";
import Botanical from "./Botanical";
import Reveal from "./Reveal";
import type { SectionMeta } from "@/content/sections";

const PIVOT = "aku 'jatuh suka' sama kamu mba din.";
const FAREWELL = "take care, mba.";

export default function EditorialSection({
  meta, paragraphs, footer,
}: { meta: SectionMeta; paragraphs: string[]; footer?: ReactNode }) {
  const nodes: ReactNode[] = [];
  paragraphs.forEach((p, i) => {
    const cls = p === PIVOT ? "pivot" : p === FAREWELL ? "farewell" : undefined;
    const para = <p data-ms className={cls}>{p}</p>;
    const revealed = meta.reveal === "all" || (Array.isArray(meta.reveal) && meta.reveal.includes(i));
    const slow = cls === "pivot" || cls === "farewell";
    nodes.push(
      revealed ? (
        <Reveal key={`p${i}`} delay={slow ? 0.1 : (i % 3) * 0.06} duration={slow ? 1.3 : 0.9} y={slow ? 10 : 16}>
          {para}
        </Reveal>
      ) : (
        <div key={`p${i}`}>{para}</div>
      ),
    );
    const pause = meta.pauses?.[i];
    if (pause) {
      nodes.push(
        <Reveal key={`k${i}`} className="pause" duration={1.2} y={8}>
          <Botanical kind={pause} className={`pause-${pause}`} />
        </Reveal>,
      );
    }
  });

  return (
    <section id={meta.id} data-chapter={meta.id} className={`chapter s${Number(meta.no)}`} aria-labelledby={`${meta.id}-h`}>
      {meta.decos.map((d) => (
        <Reveal key={d.cls} className={`deco ${d.cls}`} duration={1.6} y={10}>
          <Botanical kind={d.kind} className={d.sway ? "sway" : ""} />
        </Reveal>
      ))}
      <div className="ch-grid">
        <header className="ch-head">
          <span className="num" aria-hidden="true">{meta.no}</span>
          <h2 id={`${meta.id}-h`} className="ch-title" lang="en">{meta.title}</h2>
        </header>
        <div className="text">{nodes}</div>
      </div>
      {footer}
    </section>
  );
}
