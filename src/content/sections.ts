// Interface metadata only. This is NOT part of the manuscript (see letter.ts).
import type { BotanicalKind } from "@/components/Botanical";

export type Deco = { kind: BotanicalKind; cls: string; sway?: boolean };
export type SectionMeta = {
  id: string;
  no: string;
  title: string;
  /** which manuscript paragraphs get a one-time scroll reveal */
  reveal: "none" | "all" | number[];
  /** decorative ornament placed after the paragraph at this index */
  pauses?: Record<number, BotanicalKind>;
  decos: Deco[];
};

export const sections: SectionMeta[] = [
  { id: "quiet-ending", no: "01", title: "The Quiet Ending", reveal: [0, 2],
    decos: [{ kind: "envelope", cls: "d-env" }, { kind: "olive", cls: "d-olive" }] },
  { id: "first-saturday", no: "02", title: "The First Saturday", reveal: [0, 1, 3, 4, 6],
    decos: [{ kind: "sprout", cls: "d-sprout" }] },
  { id: "name-then-voice", no: "03", title: "A Name, Then a Voice", reveal: [0, 1, 3, 5],
    decos: [{ kind: "eucalyptus", cls: "d-euc" }] },
  { id: "things-i-noticed", no: "04", title: "The Things I Noticed", reveal: "all",
    pauses: { 2: "divider", 5: "sprig" },
    decos: [{ kind: "breath", cls: "d-breath", sway: true }, { kind: "sprig", cls: "d-sprig" }] },
  { id: "naming-the-feeling", no: "05", title: "Naming the Feeling", reveal: "all",
    decos: [{ kind: "stem", cls: "d-stem" }] },
  { id: "saying-it-honestly", no: "06", title: "Saying It Honestly", reveal: "none", decos: [] },
  { id: "what-i-carry-home", no: "07", title: "What I Carry Home", reveal: [0, 1, 2, 4], decos: [] },
];

/** Visual-only interludes, keyed by the section index they follow. */
export const interludes: Record<number, "quiet" | "pressed"> = { 1: "quiet", 3: "pressed" };
