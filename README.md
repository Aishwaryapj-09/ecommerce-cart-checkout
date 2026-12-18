# Luma Market — E-Commerce Cart & Checkout

A small React and Vite shopping app for browsing a sample collection, managing a persistent cart, and placing a demo order. The checkout saves the order and customer details in the browser; it does not take payment.

## Live demo

Open the deployed app at <https://aishwaryapj-09.github.io/ecommerce-cart-checkout/>. The source code and deployment workflow are in the [GitHub repository](https://github.com/Aishwaryapj-09/ecommerce-cart-checkout).

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Sample usage and manual test flow

1. Browse the four sample products on the home page and open **Stoneware Mug** to view its details.
2. Add it to your bag, then use the navigation to open **Bag**. The bag count and line subtotal should reflect the item.
3. Increase the quantity to 2 and check that the line subtotal and order total both double. Decrease it to 1 and verify they update again.
4. Add another item from the collection, return to the bag, and remove one item. The remaining item and total should be correct. Refresh the page and confirm the remaining cart item is still there.
5. Select **Continue to checkout**. Try submitting with a required field empty and with a malformed email; the browser should block submission.
6. Enter a name, valid email, phone number and delivery address, then place the order.
7. Confirm the success page shows the order ID, the submitted customer details, each ordered product, quantity, unit price, subtotal and total. Refresh the confirmation page to verify the saved order is still available.
8. Return to the bag; it should show the empty-cart state.

## Data storage

The cart is stored in `localStorage` under `luma-cart`. Placed orders are stored as a browser-local array under `luma-orders`. This is suitable for a demo only: data belongs to the current browser and device and is not sent to a server.

## Deployment

The production build is static. The app uses hash navigation and a relative asset base, so its product, cart, checkout and order links work without server-side route rewrites.

### GitHub Pages

1. Push the project to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` builds the app and deploys `dist` on each push to `main`. Open the **Actions** tab and wait for the Pages deployment to finish; GitHub displays the live URL in the deployment summary.

### Netlify or Vercel

Import the repository and set the build command to `npm run build` and the output directory to `dist`. No environment variables are required.

## Project structure

```text
ecommerce-cart/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── assets/
    ├── components/
    ├── data/
    ├── pages/
    └── utils/
```
