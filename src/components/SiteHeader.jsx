export default function SiteHeader({ cartCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#/" aria-label="Luma Market home">
          <span className="brand-mark" aria-hidden="true">l</span>
          <span>luma<span className="brand-light"> market</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#/">Shop</a>
          <a className="cart-link" href="#/cart">
            Bag <span className="cart-count">{cartCount}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
