import { secondaryPackaging } from "../data/secondary-packaging";

export default function SecondaryPackaging() {
  return <section className="inner-container secondary-packaging" id="secondary-packaging" aria-labelledby="secondary-packaging-heading">
    <header className="packaging-heading">
      <div><p className="eyebrow">SECONDARY PACKAGING / {secondaryPackaging.length} DIRECTIONS</p><h2 id="secondary-packaging-heading">Beyond the capsule.<br /><span>Designed for your brand.</span></h2></div>
      <p>Explore {secondaryPackaging.length} outer-packaging formats for single-dose beauty.</p>
    </header>
    <div className="packaging-grid">{secondaryPackaging.map((format, index) => <article className={`packaging-card packaging-card--${format.id}`} key={format.id} aria-labelledby={`packaging-${format.id}`}>
      <figure className={`packaging-image packaging-image--${format.id}`}><img
        src={format.id === "gashapon-machine" ? "/assets/secondary-packaging/gashapon-machine.png" : `/assets/secondary-packaging/${format.id}.webp`}
        srcSet={format.id === "gashapon-machine" ? undefined : `/assets/secondary-packaging/${format.id}-small.webp ${format.smallWidth}w, /assets/secondary-packaging/${format.id}.webp ${format.width}w`}
        sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw" alt={format.alt} width={format.width} height={format.height} loading="lazy" decoding="async"
      /></figure>
      <div className="packaging-copy">
        <p className="packaging-index">{String(index + 1).padStart(2, "0")} / {String(secondaryPackaging.length).padStart(2, "0")}</p>
        <h3 id={`packaging-${format.id}`}>{format.title}</h3>
      </div>
    </article>)}</div>
    <div className="packaging-project"><a className="text-link" href="#inquiry">Discuss your packaging <span aria-hidden="true">↗</span></a></div>
  </section>;
}
