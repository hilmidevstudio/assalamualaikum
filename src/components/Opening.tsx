import Botanical from "./Botanical";

export default function Opening() {
  return (
    <header className="cover" data-cover>
      <div className="cover-top">
        <span>Surat tercatat</span>
        <span className="cover-reference">
          REF/DOC/NO.001: LEMBAR PENGANTAR - SEBUAH KETERANGAN YANG TAK BISA DIBATALKAN
        </span>
      </div>
      <Botanical kind="breath" className="cover-art sway" />
      <div className="cover-main">
        <h1>A Quiet Kind of Beginning</h1>
        <p className="cover-note">sebuah surat, dalam bentuk yang agak modern hihi.</p>
      </div>
      <div className="cover-foot">
        <a className="begin" href="#letter">Begin reading</a>
      </div>
    </header>
  );
}
