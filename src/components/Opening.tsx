import Botanical from "./Botanical";

export default function Opening() {
  return (
    <header className="cover" data-cover>
      <div className="cover-top">
        <span>Edisi tunggal</span>
        <span>N° 01</span>
      </div>
      <Botanical kind="breath" className="cover-art sway" />
      <div className="cover-main">
        <h1>A Quiet Kind of Beginning</h1>
        <p className="cover-note">sebuah surat, dalam bentuk digital</p>
      </div>
      <div className="cover-foot">
        <a className="begin" href="#letter">Begin reading</a>
      </div>
    </header>
  );
}
