import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { secondaryPackaging } from "../data/secondary-packaging";

export default function SecondaryPackaging() {
  return <section className="inner-container secondary-packaging" id="secondary-packaging" aria-labelledby="secondary-packaging-heading">
    <header className="packaging-heading">
      <div><p className="eyebrow">SECONDARY PACKAGING / {secondaryPackaging.length} DIRECTIONS</p><h2 id="secondary-packaging-heading">Beyond the capsule.<br /><span>Designed for your brand.</span></h2></div>
      <p>How your capsules are presented shapes the experience. Explore {secondaryPackaging.length} outer-packaging formats, each with a different role in retail, sampling or everyday use.</p>
    </header>
    <div className="packaging-grid">{secondaryPackaging.map((format, index) => <article className={`packaging-card packaging-card--${format.id}`} key={format.id} aria-labelledby={`packaging-${format.id}`}>
      <figure className={`packaging-image packaging-image--${format.id}`}><img
        src={`/assets/secondary-packaging/${format.id}.webp`}
        srcSet={`/assets/secondary-packaging/${format.id}-small.webp ${format.smallWidth}w, /assets/secondary-packaging/${format.id}.webp ${format.width}w`}
        sizes="(max-width: 760px) 92vw, 46vw" alt={format.alt} width={format.width} height={format.height} loading="lazy" decoding="async"
      /></figure>
      <div className="packaging-copy">
        <p className="packaging-index">{String(index + 1).padStart(2, "0")} / {String(secondaryPackaging.length).padStart(2, "0")}</p>
        <h3 id={`packaging-${format.id}`}>{format.title}</h3>
        <p className="packaging-use">{format.use}</p>
        <p className="packaging-description">{format.description}</p>
        <ul>{format.advantages.map((advantage) => <li key={advantage}>{advantage}</li>)}</ul>
        <p className="packaging-best-for"><span>Ideal for</span>{format.bestFor}</p>
        {"layout" in format && <div className="packaging-layout" aria-labelledby={`packaging-layout-${format.id}`}>
          <h4 id={`packaging-layout-${format.id}`}>Layout explained</h4>
          <dl>{format.layout.map((part, partIndex) => <div key={part.title}>
            <dt><span className="packaging-layout-number" aria-hidden="true">{String(partIndex + 1).padStart(2, "0")}</span><span>{part.title}<small>{part.position}</small></span></dt>
            <dd>{part.description}</dd>
          </div>)}</dl>
        </div>}
      </div>
    </article>)}</div>
    <div className="packaging-project"><p>Start with your capsule selection, sales channel and brand identity. We can discuss the outer format, layout and finish around your project.</p><a className="text-link" href="#inquiry">Discuss your packaging <ArrowUpRight size="1.125rem" /></a></div>
  </section>;
}
