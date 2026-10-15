# OGY Store frontend — button functionality fixes

This update focuses on the home page and its navigation / product actions.

## Updated behavior

- Hero **Shop Now** and **Explore Store** links are real, single clickable links (not nested buttons).
- Hero slide dots switch the active slide; the automatic carousel remains enabled.
- Featured-category and product-carousel arrows safely scroll their matching horizontal slider.
- Featured category cards and **Shop Now** actions open search results for that category.
- **View More Categories** expands/collapses the extra category list; category tiles open search.
- Product image/title links open product details.
- **Add To Cart** adds to the local cart immediately; signed-in customers also attempt backend cart sync.
- Wishlist buttons update the local wishlist immediately, including when the backend is offline; signed-in customers also attempt backend sync.
- Navbar links, search, cart, wishlist, account and mobile menu continue to use the app's routes.
- Newsletter validates the email and stores subscriptions in browser local storage, with an error message if browser storage is unavailable.
- Slider arrows no longer throw if their target element is unavailable, and have button types / accessible labels.

## Important: backend-dependent features

Product lists, product detail data, location lookup, customer login, server-side cart/wishlist sync, orders and payment still require the matching backend to be running and correctly configured. The frontend's default API URL is `http://localhost:5000/api` in `.env`. Change `VITE_API_URL` if your backend uses another address. A successful local cart/wishlist interaction does not mean a server request or payment succeeded.

## Run locally

1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal in the project folder and run `npm install`.
4. Confirm `.env` has the correct `VITE_API_URL` for your backend.
5. Start the backend in its own terminal.
6. Run `npm run dev` and open the local URL printed by Vite.
7. To check a production build, run `npm run build`.
