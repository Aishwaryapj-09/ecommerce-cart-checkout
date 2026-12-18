export const products = [
  {
    id: 'mug',
    slug: 'stoneware-mug',
    name: 'Stoneware Mug',
    category: 'Kitchen',
    price: 24,
    description: 'A quietly beautiful mug for slow mornings and one more cup.',
    details: 'Hand-finished stoneware with a soft matte glaze. Holds 12 oz and is made for everyday use.',
    image: new URL('../assets/stoneware-mug.svg', import.meta.url).href,
    color: 'sand',
  },
  {
    id: 'lamp',
    slug: 'arc-desk-lamp',
    name: 'Arc Desk Lamp',
    category: 'Living',
    price: 68,
    description: 'A warm pool of light for the last page of the day.',
    details: 'A compact powder-coated metal lamp with a weighted base and warm, focused light.',
    image: new URL('../assets/arc-desk-lamp.svg', import.meta.url).href,
    color: 'blue',
  },
  {
    id: 'notebook',
    slug: 'daily-notebook',
    name: 'Daily Notebook',
    category: 'Stationery',
    price: 16,
    description: 'A little room for lists, sketches and ideas worth keeping.',
    details: '160 pages of smooth, responsibly sourced paper in a durable clothbound cover.',
    image: new URL('../assets/daily-notebook.svg', import.meta.url).href,
    color: 'rose',
  },
  {
    id: 'headphones',
    slug: 'studio-headphones',
    name: 'Studio Headphones',
    category: 'Technology',
    price: 89,
    description: 'Comfortable, clear sound for getting lost in a good album.',
    details: 'Lightweight over-ear headphones with soft cushions, a wired connection and a balanced sound profile.',
    image: new URL('../assets/studio-headphones.svg', import.meta.url).href,
    color: 'mint',
  },
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);
