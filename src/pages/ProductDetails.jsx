import { formatPrice } from '../data/products.js';

export default function ProductDetails({ product, onAdd }) {
  if (!product) {
    return <main className="content-page empty-state"><p className="eyebrow">A little detour</p><h1>We couldn't find that item.</h1><a className="button button-dark" href="#/">Back to the collection</a></main>;
  }

  return (
    <main className="content-page">
      <a className="back-link" href="#/">← Back to the collection</a>
      <section className="detail-layout">
        <div className={`detail-art art-${product.color}`}><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category} · Luma essentials</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-lead">{product.description}</p>
          <p className="detail-description">{product.details}</p>
          <button className="button button-dark detail-add" onClick={() => onAdd(product.id)}>Add to bag <span aria-hidden="true">+</span></button>
          <p className="detail-footnote">A lovely little thing, ready for everyday.</p>
        </div>
      </section>
    </main>
  );
}
