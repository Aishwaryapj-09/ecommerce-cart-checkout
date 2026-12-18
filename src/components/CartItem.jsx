import { formatPrice } from '../data/products.js';
import QuantityControl from './QuantityControl.jsx';

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="cart-item">
      <a className={`cart-item-art art-${item.color}`} href={`#/product/${item.slug}`}>
        <img src={item.image} alt="" />
      </a>
      <div className="cart-item-main">
        <div className="cart-item-title">
          <div>
            <p className="eyebrow">{item.category}</p>
            <a href={`#/product/${item.slug}`} className="product-name">{item.name}</a>
          </div>
          <span className="price mobile-price">{formatPrice(item.price * item.quantity)}</span>
        </div>
        <p className="muted cart-unit-price">{formatPrice(item.price)} each</p>
        <div className="cart-item-actions">
          <QuantityControl quantity={item.quantity} onChange={(quantity) => onQuantityChange(item.id, quantity)} label={`${item.name} quantity`} />
          <button className="remove-button" type="button" onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      </div>
      <span className="price desktop-price">{formatPrice(item.price * item.quantity)}</span>
    </article>
  );
}
