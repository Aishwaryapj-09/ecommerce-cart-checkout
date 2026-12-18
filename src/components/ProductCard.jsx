import { formatPrice } from '../data/products.js';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <a className={`product-art art-${product.color}`} href={`#/product/${product.slug}`} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} />
        <span className="art-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="product-card-info">
        <div>
          <p className="eyebrow">{product.category}</p>
          <a className="product-name" href={`#/product/${product.slug}`}>{product.name}</a>
        </div>
        <span className="price">{formatPrice(product.price)}</span>
      </div>
      <button className="text-button" onClick={() => onAdd(product.id)}>Add to bag <span aria-hidden="true">+</span></button>
    </article>
  );
}
