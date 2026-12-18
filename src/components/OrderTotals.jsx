import { formatPrice } from '../data/products.js';

export default function OrderTotals({ total, action, actionLabel = 'Continue to checkout', note }) {
  return (
    <aside className="summary-card">
      <h2>Order summary</h2>
      <div className="summary-row"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
      <div className="summary-row"><span>Delivery</span><span>Free</span></div>
      <div className="summary-divider" />
      <div className="summary-row summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
      {note && <p className="summary-note">{note}</p>}
      {action}
      {actionLabel && <span className="secure-note">Thoughtfully packed, always.</span>}
    </aside>
  );
}
