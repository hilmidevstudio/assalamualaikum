import Botanical from "./Botanical";
import Reveal from "./Reveal";

export default function Closing() {
  return (
    <footer className="colophon">
      <Reveal className="colophon-art" duration={1.6} y={10}>
        <Botanical kind="eucalyptus" />
      </Reveal>
      <p className="colophon-title">Concordia parvae res crescunt.</p>
      <p className="colophon-note">
        Dalam keselarasan, hal-hal kecil pun bertumbuh.
        <br />— Desiderius Erasmus (Adagia)
      </p>
    </footer>
  );
}
