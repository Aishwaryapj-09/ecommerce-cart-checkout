import CartItem from '../components/CartItem.jsx';
import OrderTotals from '../components/OrderTotals.jsx';

export default function CartPage({ items, total, onQuantityChange, onRemove }) {
  return (
    <main className="content-page">
      <p className="eyebrow">Your picks</p>
      <div className="page-heading-row"><h1>Your bag<span className="heading-count">({items.length})</span></h1><a className="back-link" href="#/">Continue shopping ↗</a></div>
      {!items.length ? (
        <section className="empty-state">
          <div className="empty-icon" aria-hidden="true">○</div>
          <h2>Your bag is taking a little breather.</h2>
          <p className="muted">Find something lovely to bring home.</p>
          <a className="button button-dark" href="#/">Explore the collection</a>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-list" aria-label="Items in your bag">
            {items.map((item) => <CartItem key={item.id} item={item} onQuantityChange={onQuantityChange} onRemove={onRemove} />)}
          </section>
          <OrderTotals total={total} action={<a className="button button-dark button-full" href="#/checkout">Continue to checkout <span aria-hidden="true">→</span></a>} />
        </div>
      )}
    </main>
  );
}
