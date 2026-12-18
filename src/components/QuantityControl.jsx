export default function QuantityControl({ quantity, onChange, label = 'Quantity' }) {
  return (
    <div className="quantity-control" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(quantity - 1)} disabled={quantity <= 1}>−</button>
      <span aria-live="polite">{quantity}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(quantity + 1)}>+</button>
    </div>
  );
}
