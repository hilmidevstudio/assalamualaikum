import Botanical from "./Botanical";
import Reveal from "./Reveal";

export default function Interlude({ variant }: { variant: "quiet" | "pressed" }) {
  return (
    <div className={`interlude interlude-${variant}`} aria-hidden="true">
      <Reveal className="interlude-art" duration={1.6} y={10}>
        {variant === "quiet" ? (
          <>
            <Botanical kind="breath" className="ia sway" />
            <Botanical kind="sprig" className="ib" />
          </>
        ) : (
          <Botanical kind="pressed" className="ia" />
        )}
      </Reveal>
    </div>
  );
}
