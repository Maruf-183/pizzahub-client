# PizzaHub

Pizza ordering and delivery platform. Customers browse local pizza shops and order, vendors manage menus and orders, admins moderate users, items and payments.

- Live site: https://pizzahub-client-ruddy.vercel.app
- Client repo: https://github.com/Maruf-183/pizzahub-client
- Server repo: https://github.com/Maruf-183/pizzahub-server

## Features
Email and Google sign in, role based dashboards with charts, menu moderation, search, filter and price sorting, order workflow with status timeline, Stripe Premium subscription, reviews and ratings, wishlist, email notifications, dark mode.

## Stack
next, react, typescript, tailwindcss, shadcn/ui, motion, better-auth, @better-auth/mongo-adapter, mongodb, next-themes, lucide-react, sonner, @vercel/functions

## Run locally
    npm install
    npm run dev

Run the server repo on port 5000 at the same time.

## Environment variables
MONGODB_URI, BETTER_AUTH_SECRET, BETTER_AUTH_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, API_URL

## Challenges
**Search and sorting:** the Browse Menu sends `search`, `category`, `location`, `minPrice`, `maxPrice` and `sort` (`newest`, `price_asc`, `price_desc`) to `GET /api/menu`.

**JWT flow:** Better Auth issues a JWT, the client sends it as a Bearer token through the `/backend` proxy, and Express middleware verifies it with the JWKS endpoint before checking the role.

**Design:** warm pizza theme, consistent headings and buttons, equal height cards, skeleton, empty and error states, responsive layout and dark mode.

## Testing payments
Card 4242 4242 4242 4242, any future expiry, any CVC.
