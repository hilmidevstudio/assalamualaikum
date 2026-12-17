import Botanical from "./Botanical";

export default function Opening() {
  return (
    <header className="cover" data-cover>
      <div className="cover-top">
        <span>IN GRATITUDE TO GOD</span>
        <span className="cover-reference">
          SUMBAWA BARAT, 17.12.2026
        </span>
      </div>
      <Botanical kind="breath" className="cover-art sway" />
      <div className="cover-main">
        <h1>A Quiet Kind of Beginning</h1>
        <p className="cover-note">sebuah surat buat mba din, tapi ini dalam bentuk yang agak modern aja hihihi.</p>
      </div>
      <div className="cover-foot">
        <a className="begin" href="#letter">Begin reading</a>
      </div>
    </header>
  );
}
