import ProductCard from '../components/ProductCard.jsx';

export default function ProductListing({ products, onAdd }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Good things, made to last</p>
          <h1>Everyday,<br /><em>considered.</em></h1>
          <p className="hero-description">A small collection of useful, lovely things for the rituals that make a day.</p>
          <a className="button button-dark" href="#products">Explore the collection <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-sun" />
          <div className="hero-stem stem-one" />
          <div className="hero-stem stem-two" />
          <div className="hero-leaf leaf-one" />
          <div className="hero-leaf leaf-two" />
          <div className="hero-leaf leaf-three" />
          <div className="hero-vase" />
          <span className="hero-caption">Objects with a little more meaning</span>
        </div>
      </section>

      <section className="collection" id="products">
        <div className="section-heading">
          <div><p className="eyebrow">The good stuff</p><h2>Made for your everyday</h2></div>
          <span className="muted">{products.length} thoughtful finds</span>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </div>
      </section>
      <footer className="site-footer"><span>luma market</span><span>Find joy in the little things.</span></footer>
    </main>
  );
}
