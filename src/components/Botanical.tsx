import type { CSSProperties } from "react";

/**
 * Original fine-line botanical illustrations, drawn procedurally so each one
 * has its own composition. All are decorative (aria-hidden).
 */
export type BotanicalKind =
  | "breath"
  | "eucalyptus"
  | "olive"
  | "sprout"
  | "pressed"
  | "sprig"
  | "stem"
  | "divider"
  | "envelope";

type P = [number, number];
type Q = [P, P, P];

const RAD = Math.PI / 180;
const n = (v: number) => Math.round(v * 10) / 10;
const curve = ([a, b, c]: Q) => `M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;

function pt([p0, p1, p2]: Q, t: number) {
  const u = 1 - t;
  const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
  const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
  const dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return { x, y, a: Math.atan2(dy, dx) / RAD };
}

const fillLeaf: CSSProperties = { fill: "var(--leaf-fill)" };
const fillFlower: CSSProperties = { fill: "var(--flower-fill)" };

function Leaf({ x, y, dir, l, w }: { x: number; y: number; dir: number; l: number; w: number }) {
  return (
    <g transform={`translate(${n(x)} ${n(y)}) rotate(${n(dir + 90)})`}>
      <path
        style={fillLeaf}
        d={`M0 0C${n(w)} ${n(-l * 0.3)} ${n(w * 0.8)} ${n(-l * 0.8)} 0 ${n(-l)}C${n(-w * 0.8)} ${n(-l * 0.8)} ${n(-w)} ${n(-l * 0.3)} 0 0Z`}
      />
      <path d={`M0 0V${n(-l * 0.82)}`} strokeOpacity=".5" />
    </g>
  );
}

function Cluster({ x, y, dir, len = 12 }: { x: number; y: number; dir: number; len?: number }) {
  return (
    <g>
      {[-34, 0, 34].map((d, i) => {
        const a = (dir + d) * RAD;
        const l = len * (i === 1 ? 1.2 : 1);
        const ex = x + Math.cos(a) * l;
        const ey = y + Math.sin(a) * l;
        return (
          <g key={i}>
            <path d={`M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}`} />
            <circle cx={n(ex)} cy={n(ey)} r="2.4" style={fillFlower} />
            <circle cx={n(ex)} cy={n(ey)} r=".55" />
          </g>
        );
      })}
    </g>
  );
}

function Flower({ x, y, r, rot = 0 }: { x: number; y: number; r: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={n(-r * 0.55)} rx={n(r * 0.36)} ry={n(r * 0.58)} transform={`rotate(${a})`} style={fillFlower} />
      ))}
      <circle r={n(r * 0.13)} />
      {[0, 120, 240].map((a) => (
        <circle key={a} cx={n(Math.cos((a - 90) * RAD) * r * 0.3)} cy={n(Math.sin((a - 90) * RAD) * r * 0.3)} r=".6" />
      ))}
    </g>
  );
}

function Breath() {
  const stem: Q = [[60, 198], [36, 112], [62, 16]];
  const lens = [36, 34, 30, 27, 22];
  return (
    <>
      <path d={curve(stem)} />
      {[0.2, 0.34, 0.48, 0.62, 0.76].map((t, i) => {
        const s = i % 2 ? 1 : -1;
        const p = pt(stem, t);
        const d = p.a + s * 50;
        const L = lens[i];
        const cx = p.x + Math.cos((p.a + s * 24) * RAD) * L * 0.55;
        const cy = p.y + Math.sin((p.a + s * 24) * RAD) * L * 0.55;
        const ex = p.x + Math.cos(d * RAD) * L;
        const ey = p.y + Math.sin(d * RAD) * L;
        return (
          <g key={i}>
            <path d={`M${n(p.x)} ${n(p.y)}Q${n(cx)} ${n(cy)} ${n(ex)} ${n(ey)}`} />
            <Cluster x={ex} y={ey} dir={d - s * 10} len={11} />
          </g>
        );
      })}
      <Cluster x={62} y={16} dir={-90} len={13} />
    </>
  );
}

function Eucalyptus() {
  const stem: Q = [[60, 198], [80, 110], [54, 14]];
  const ts = [0.14, 0.26, 0.38, 0.5, 0.62, 0.74, 0.86];
  const ls = [30, 28, 26, 23, 20, 16, 12];
  return (
    <>
      <path d={curve(stem)} />
      {ts.map((t, i) => {
        const p = pt(stem, t);
        const s = i % 2 ? 1 : -1;
        return <Leaf key={i} x={p.x} y={p.y} dir={p.a + s * 58} l={ls[i]} w={ls[i] * 0.62} />;
      })}
      <Leaf x={54} y={14} dir={-98} l={10} w={6} />
    </>
  );
}

function Olive() {
  const stem: Q = [[60, 198], [44, 120], [66, 18]];
  const ts = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  return (
    <>
      <path d={curve(stem)} />
      {ts.map((t, i) => {
        const p = pt(stem, t);
        const s = i % 2 ? 1 : -1;
        return <Leaf key={i} x={p.x} y={p.y} dir={p.a + s * 42} l={34 - i * 1.6} w={5.4} />;
      })}
      <Leaf x={66} y={18} dir={-86} l={16} w={4} />
      {[0.33, 0.55].map((t, i) => {
        const p = pt(stem, t);
        const s = i ? 1 : -1;
        const a = (p.a + s * 78) * RAD;
        const ex = p.x + Math.cos(a) * 9;
        const ey = p.y + Math.sin(a) * 9 + 3;
        return (
          <g key={t}>
            <path d={`M${n(p.x)} ${n(p.y)}L${n(ex)} ${n(ey)}`} />
            <ellipse cx={n(ex)} cy={n(ey + 4.2)} rx="2.7" ry="3.9" style={{ fill: "var(--leaf-fill)" }} />
          </g>
        );
      })}
    </>
  );
}

function Sprout() {
  const stem: Q = [[40, 258], [22, 150], [44, 26]];
  return (
    <>
      <path d={curve(stem)} />
      {[0.2, 0.36, 0.52].map((t, i) => {
        const p = pt(stem, t);
        return <Leaf key={t} x={p.x} y={p.y} dir={p.a + (i % 2 ? 48 : -48)} l={18 - i * 2} w={6.5} />;
      })}
      <Leaf x={pt(stem, 0.76).x} y={pt(stem, 0.76).y} dir={pt(stem, 0.76).a - 38} l={15} w={5} />
      <Leaf x={44} y={26} dir={-62} l={19} w={5.5} />
      <Leaf x={44} y={26} dir={-118} l={16} w={4.6} />
      <ellipse cx="44" cy="14" rx="2.2" ry="5" style={fillLeaf} />
    </>
  );
}

function Sprig() {
  const stem: Q = [[30, 98], [22, 60], [34, 8]];
  return (
    <>
      <path d={curve(stem)} />
      {[0.32, 0.48, 0.64, 0.8].map((t, i) => {
        const p = pt(stem, t);
        return <Leaf key={t} x={p.x} y={p.y} dir={p.a + (i % 2 ? 50 : -50)} l={17 - i * 2} w={5.2} />;
      })}
    </>
  );
}

function Stem() {
  const stem: Q = [[20, 218], [8, 130], [22, 30]];
  return (
    <>
      <path d={curve(stem)} />
      <Leaf x={pt(stem, 0.28).x} y={pt(stem, 0.28).y} dir={pt(stem, 0.28).a + 52} l={24} w={9} />
      <Leaf x={pt(stem, 0.52).x} y={pt(stem, 0.52).y} dir={pt(stem, 0.52).a - 50} l={19} w={7.5} />
      <ellipse cx="22" cy="20" rx="3.6" ry="9" style={fillLeaf} transform="rotate(4 22 20)" />
      <path d="M18.6 30Q22 24 25.6 30" />
    </>
  );
}

function PressedContent({ shadow }: { shadow: boolean }) {
  const A: Q = [[150, 292], [112, 220], [92, 96]];
  const B: Q = [[150, 292], [176, 200], [204, 76]];
  const C: Q = [[150, 292], [200, 240], [236, 160]];
  const D: Q = [[150, 292], [138, 170], [146, 36]];
  const style = shadow
    ? ({ "--leaf-fill": "none", "--flower-fill": "none", color: "var(--ink)", opacity: 0.08 } as CSSProperties)
    : undefined;
  return (
    <g style={style}>
      <path d={curve(A)} />
      <path d={curve(B)} />
      <path d={curve(C)} />
      <path d={curve(D)} />
      {[
        [A, 0.35, -50, 30, 11],
        [A, 0.55, 50, 26, 10],
        [B, 0.42, 52, 24, 9],
        [C, 0.5, -48, 22, 8],
        [D, 0.3, -50, 20, 7.5],
        [D, 0.46, 52, 18, 7],
      ].map(([q, t, s, l, w], i) => {
        const p = pt(q as Q, t as number);
        return <Leaf key={i} x={p.x} y={p.y} dir={p.a + (s as number)} l={l as number} w={w as number} />;
      })}
      <Flower x={92} y={96} r={30} rot={12} />
      <Flower x={204} y={76} r={22} rot={-20} />
      <Flower x={236} y={160} r={16} rot={30} />
      {[0.55, 0.72].map((t, i) => {
        const p = pt(D, t);
        const d = p.a + (i ? 46 : -46);
        const ex = p.x + Math.cos(d * RAD) * 30;
        const ey = p.y + Math.sin(d * RAD) * 30;
        return (
          <g key={t}>
            <path d={`M${n(p.x)} ${n(p.y)}L${n(ex)} ${n(ey)}`} />
            <Cluster x={ex} y={ey} dir={d} len={9} />
          </g>
        );
      })}
      <Cluster x={146} y={36} dir={-90} len={12} />
    </g>
  );
}

function Pressed() {
  return (
    <>
      <g transform="translate(3 4)">
        <PressedContent shadow />
      </g>
      <PressedContent shadow={false} />
    </>
  );
}

function Divider() {
  return (
    <>
      <path d="M0 12H84" strokeOpacity=".7" />
      <path d="M116 12H200" strokeOpacity=".7" />
      <path d="M100 21V13" />
      <Leaf x={100} y={15} dir={-142} l={12} w={4.2} />
      <Leaf x={100} y={15} dir={-38} l={12} w={4.2} />
      <circle cx="90" cy="12" r=".9" />
      <circle cx="110" cy="12" r=".9" />
    </>
  );
}

function Envelope() {
  return (
    <>
      <rect x="4" y="8" width="132" height="76" rx="1.5" />
      <path d="M4 84L52 44M136 84L88 44M4 8L70 56L136 8" strokeOpacity=".55" />
      <rect x="104" y="14" width="24" height="29" strokeDasharray="1.6 1.8" />
      <Leaf x={116} y={38} dir={-90} l={15} w={4.6} />
      <circle cx="90" cy="30" r="12" strokeDasharray="2 2" strokeOpacity=".7" />
      <path d="M62 22q4-3 8 0t8 0M62 28q4-3 8 0t8 0M62 34q4-3 8 0t8 0" strokeOpacity=".6" />
    </>
  );
}

const VIEW: Record<BotanicalKind, string> = {
  breath: "0 0 120 200",
  eucalyptus: "0 0 120 200",
  olive: "0 0 120 200",
  sprout: "0 0 80 260",
  pressed: "0 0 300 300",
  sprig: "0 0 60 100",
  stem: "0 0 40 220",
  divider: "0 0 200 24",
  envelope: "0 0 140 92",
};

export default function Botanical({ kind, className = "" }: { kind: BotanicalKind; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={VIEW[kind]}
      className={`bot bot-${kind} ${className}`}
      fill="none"
      stroke="currentColor"
    >
      {kind === "breath" && <Breath />}
      {kind === "eucalyptus" && <Eucalyptus />}
      {kind === "olive" && <Olive />}
      {kind === "sprout" && <Sprout />}
      {kind === "pressed" && <Pressed />}
      {kind === "sprig" && <Sprig />}
      {kind === "stem" && <Stem />}
      {kind === "divider" && <Divider />}
      {kind === "envelope" && <Envelope />}
    </svg>
  );
}
