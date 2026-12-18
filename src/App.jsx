import { useEffect, useMemo, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import { products } from './data/products.js';
import { readStorage, writeStorage } from './utils/storage.js';
import ProductListing from './pages/ProductListing.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';

function currentRoute() {
  return window.location.hash.replace(/^#/, '') || '/';
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [cart, setCart] = useState(() => readStorage('luma-cart', []));
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => writeStorage('luma-cart', cart), [cart]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const lines = useMemo(() => cart.map((entry) => {
    const product = products.find((item) => item.id === entry.id);
    return product && Number.isInteger(entry.quantity) && entry.quantity > 0
      ? { ...product, quantity: entry.quantity }
      : null;
  }).filter(Boolean), [cart]);
  const total = lines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = lines.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(id) {
    setCart((current) => {
      const found = current.find((item) => item.id === id);
      return found
        ? current.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { id, quantity: 1 }];
    });
    setToast('Added to your bag');
  }

  function setQuantity(id, quantity) {
    if (quantity < 1) return;
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity } : item));
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function placeOrder(customer) {
    const order = {
      id: `LM-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      customer,
      items: lines.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        color: item.color,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity,
      })),
      total,
    };
    const orders = readStorage('luma-orders', []);
    writeStorage('luma-orders', [...orders, order]);
    setCart([]);
    window.location.hash = `/order/${order.id}`;
  }

  let page;
  if (route === '/cart') {
    page = <CartPage items={lines} total={total} onQuantityChange={setQuantity} onRemove={removeFromCart} />;
  } else if (route === '/checkout') {
    page = <CheckoutPage items={lines} total={total} onSubmit={placeOrder} />;
  } else if (route.startsWith('/order/')) {
    const orderId = decodeURIComponent(route.slice('/order/'.length));
    const order = readStorage('luma-orders', []).find((entry) => entry.id === orderId);
    page = <OrderConfirmation order={order} />;
  } else if (route.startsWith('/product/')) {
    const slug = decodeURIComponent(route.slice('/product/'.length));
    page = <ProductDetails product={products.find((item) => item.slug === slug)} onAdd={addToCart} />;
  } else {
    page = <ProductListing products={products} onAdd={addToCart} />;
  }

  return (
    <>
      <SiteHeader cartCount={cartCount} />
      {toast && <div className="toast" role="status">{toast} <span aria-hidden="true">✓</span></div>}
      {page}
    </>
  );
}
