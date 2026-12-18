import { formatPrice } from '../data/products.js';

export default function OrderConfirmation({ order }) {
  if (!order) {
    return <main className="content-page empty-state"><p className="eyebrow">Order not found</p><h1>We couldn't find that order.</h1><a className="button button-dark" href="#/">Back to the collection</a></main>;
  }

  return (
    <main className="content-page confirmation-page">
      <div className="success-mark" aria-hidden="true">✓</div>
      <p className="eyebrow">A little something is on its way</p>
      <h1>Thank you, {order.customer.name.split(' ')[0]}.</h1>
      <p className="confirmation-lead">Your order is confirmed. We’ve saved your details and the pieces you picked.</p>
      <p className="order-number">Order {order.id}</p>
      <div className="confirmation-grid">
        <section className="confirmation-card">
          <h2>Order summary</h2>
          {order.items.map((item) => (
            <div className="confirmed-item" key={item.id}>
              <div className={`confirmed-thumb art-${item.color}`}><img src={item.image} alt="" /></div>
              <div className="confirmed-item-name"><span>{item.name}</span><small>Qty {item.quantity} · {formatPrice(item.price)} each</small></div>
              <span>{formatPrice(item.subtotal)}</span>
            </div>
          ))}
          <div className="summary-divider" />
          <div className="summary-row"><span>Delivery</span><span>Free</span></div>
          <div className="summary-row summary-total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
        </section>
        <section className="confirmation-card customer-card">
          <h2>Delivery details</h2>
          <p>{order.customer.name}</p>
          <p>{order.customer.email}</p>
          <p>{order.customer.phone}</p>
          <p className="address-text">{order.customer.address}</p>
        </section>
      </div>
      <a className="button button-dark confirmation-continue" href="#/">Back to the collection <span aria-hidden="true">↗</span></a>
    </main>
  );
}
