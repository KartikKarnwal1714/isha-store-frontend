# OGY Store | Storefront

This source package was tested with Node.js 24 and npm. Extract it to its own folder. Open a terminal in the folder containing package.json. Keep your existing repository history, hosting settings and private environment values.

## Local preview

1. Start the updated backend. The default API address is `http://localhost:5000/api`.
2. For another backend, copy `.env.example` to `.env` and set `VITE_API_URL`.
3. Run `npm ci`, then `npm run dev`. Open the local address printed by Vite.

## Deployment

1. Back up the existing release. Deploy the updated backend first.
2. Set `VITE_API_URL` to your hosted API address ending in `/api` before building. This value is public. Keep private keys on the server.
3. Run `npm ci` and `npm run build` with build dependencies installed. A build host can run these commands from the project root.
4. Publish the full contents of `dist` together. Keep the current single-page app fallback to `index.html` and publish all generated chunks. Exclude `node_modules` from uploads.
5. Check a direct product link and reload the page after publishing.

## Product suggestions

Department pages end with the subcategory tiles and existing navigation. Inside a subcategory and on a product page, the store shows up to eight in-stock suggestions. It picks two matching personal care products followed by one matching piece of jewellery when stock allows. It excludes the current item and hides an empty section. A separate purchase-history row requires matching items from real orders.

Men and Women can also see jewellery marked Unisex. Kids see only jewellery marked for children. Use the jewellery audience field in the admin panel to classify pieces that have no audience. Product details still request the full set of available colours and sizes.

## Existing checkout limitation

The supplied checkout can mark online orders as paid before verifying payment with Razorpay. Keep online payment disabled until verification is enforced and tested. The cart and checkout also use different shipping and coupon rules. These flows are unchanged in this update.
