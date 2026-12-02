import type { Product, ProductFeature } from "../data/products";

export default function ProductBenefits({ features, freshnessLayers }: { features: ProductFeature[]; freshnessLayers?: Product["layers"] }) {
  return <section className="inner-container product-benefits-story" id="advantages" aria-labelledby="product-benefits-heading">
    <header className="product-benefits-heading">
      <p className="eyebrow">THE BOBII BALL ADVANTAGE</p>
      <h2 id="product-benefits-heading">Five advantages.<br /><span>One BOBII BALL.</span></h2>
    </header>
    <div className="product-benefits-list">{features.map((feature, index) => <article className={`benefit-story${index % 2 === 1 ? " benefit-story--reversed" : ""}${feature.id === "freshness-protection" ? " benefit-story--freshness" : ""}`} id={`advantage-${feature.id}`} key={feature.id}>
      {feature.id === "freshness-protection" && freshnessLayers && <span className="benefit-structure-anchor" id="five-layer-structure" aria-hidden="true" />}
      <figure className={`benefit-media benefit-media--${feature.media.layout}`}>
        {feature.media.images.map((image) => <img key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />)}
      </figure>
      <div className="benefit-story-copy">
        <span className="benefit-story-index">{String(index + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}</span>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <ul>{feature.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
      </div>
      {feature.id === "freshness-protection" && freshnessLayers && <div className="benefit-layer-details">
        <ol className="layer-list" aria-label="Five-layer material structure">{freshnessLayers.map((layer, layerIndex) => <li key={`${layer.material}-${layerIndex}`}><span>0{layerIndex + 1}</span><div><h4 translate={layer.material === "PE" || layer.material === "EVOH" ? "no" : undefined}>{layer.material}</h4><p>{layer.description}</p></div></li>)}</ol>
      </div>}
    </article>)}</div>
  </section>;
}
