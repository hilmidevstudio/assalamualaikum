import Botanical from "./Botanical";
import Reveal from "./Reveal";

export default function Closing() {
  return (
    <footer className="colophon">
      <Reveal className="colophon-art" duration={1.6} y={10}>
        <Botanical kind="eucalyptus" />
      </Reveal>
      <p className="colophon-title">A Quiet Kind of Beginning</p>
      <p className="colophon-note">Edisi tunggal · halaman statis, tanpa pelacak dan tanpa cookie</p>
    </footer>
  );
}
