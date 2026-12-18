import { formatPrice } from '../data/products.js';

export default function CheckoutPage({ items, total, onSubmit }) {
  if (!items.length) {
    return <main className="content-page empty-state"><p className="eyebrow">Almost there</p><h1>Your bag is empty.</h1><p className="muted">Add something lovely before checking out.</p><a className="button button-dark" href="#/">Explore the collection</a></main>;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const formData = new FormData(event.currentTarget);
    onSubmit({
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      phone: formData.get('phone').trim(),
      address: formData.get('address').trim(),
    });
  }

  return (
    <main className="content-page">
      <a className="back-link" href="#/cart">← Back to your bag</a>
      <p className="eyebrow checkout-eyebrow">The final little step</p>
      <h1 className="checkout-title">Delivery details</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Who should we send it to?</h2>
          <label htmlFor="name">Full name <span>*</span></label>
          <input id="name" name="name" autoComplete="name" required maxLength="100" />
          <label htmlFor="email">Email address <span>*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength="254" />
          <label htmlFor="phone">Phone number <span>*</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength="30" />
          <label htmlFor="address">Delivery address <span>*</span></label>
          <textarea id="address" name="address" autoComplete="street-address" rows="3" required maxLength="400" />
          <p className="form-note"><span aria-hidden="true">✳</span> All fields are required.</p>
          <button className="button button-dark button-full place-order" type="submit">Place order <span aria-hidden="true">→</span></button>
        </form>
        <aside className="checkout-summary">
          <h2>In your bag <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2>
          <div className="checkout-items">
            {items.map((item) => (
              <div className="checkout-item" key={item.id}>
                <div className={`checkout-thumb art-${item.color}`}><img src={item.image} alt="" /><span>{item.quantity}</span></div>
                <div className="checkout-item-name"><span>{item.name}</span><small>{formatPrice(item.price)} each</small></div>
                <span className="checkout-item-price">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="summary-divider" />
          <div className="summary-row"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>Free</span></div>
          <div className="summary-divider" />
          <div className="summary-row summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
          <p className="summary-note">Payment is not collected in this demo checkout.</p>
        </aside>
      </div>
    </main>
  );
}
