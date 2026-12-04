import { secondaryPackagingCategories } from "../data/secondary-packaging";

export default function SecondaryPackaging() {
  const visualCount = secondaryPackagingCategories.reduce((count, category) => count + category.visuals.length, 0);

  return <section className="inner-container secondary-packaging" id="secondary-packaging" aria-labelledby="secondary-packaging-heading">
    <header className="packaging-heading">
      <div>
        <p className="eyebrow">SECONDARY PACKAGING / {secondaryPackagingCategories.length} SOLUTIONS</p>
        <h2 id="secondary-packaging-heading">Beyond the capsule.<br /><span>Designed for your brand.</span></h2>
      </div>
      <p>Explore {secondaryPackagingCategories.length} packaging directions and {visualCount} visual concepts, arranged by the way people discover, use, keep and share a single-dose product.</p>
    </header>
    <div className="packaging-category-grid">
      {secondaryPackagingCategories.map((category, categoryIndex) => <article className={`packaging-category packaging-category--${category.id}`} key={category.id} aria-labelledby={`packaging-category-${category.id}`}>
        <header className="packaging-category-heading">
          <p className="packaging-index">{String(categoryIndex + 1).padStart(2, "0")} / {String(secondaryPackagingCategories.length).padStart(2, "0")}</p>
          <h3 id={`packaging-category-${category.id}`}>{category.title}</h3>
          <p>{category.value}</p>
        </header>
        <div className="packaging-visual-grid">
          {category.visuals.map((item, itemIndex) => <figure className={`packaging-visual packaging-visual--${itemIndex === 0 ? "featured" : "standard"}`} key={item.id}>
            <div className="packaging-visual-frame">
              <img
                src={`/assets/secondary-categories/${item.id}.webp`}
                srcSet={`/assets/secondary-categories/${item.id}-small.webp 700w, /assets/secondary-categories/${item.id}.webp ${item.width}w`}
                sizes="(max-width: 760px) 88vw, (max-width: 1100px) 42vw, 30vw"
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={categoryIndex < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
            <figcaption>{item.label}</figcaption>
          </figure>)}
        </div>
      </article>)}
    </div>
    <div className="packaging-project"><p>Start with the use case, sales channel and brand identity. We can shape the outer format and visual system around your project.</p><a className="text-link" href="#inquiry">Discuss your packaging <span aria-hidden="true">↗</span></a></div>
  </section>;
}
