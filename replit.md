# Grillo Services - Headless WordPress/WooCommerce Frontend

## Overview
A modern React-based headless frontend for Grillo Services (grilloservices.com), a bulk landscape supplies and organic recycling business in Milford, CT. This application replaces the existing WordPress/Elementor theme with a clean React SPA while keeping the WordPress/WooCommerce backend for data, checkout, and order management.

## Architecture
- **Frontend**: React SPA with Wouter routing, TanStack Query, Tailwind CSS, Shadcn UI
- **Backend**: Express.js proxy server that forwards API requests to the WordPress/WooCommerce REST API
- **Data Source**: WordPress REST API (wp/v2) and WooCommerce REST API (wc/v3) at grilloservices.com
- **Checkout**: Redirects to the existing WordPress/Elementor Pro checkout page
- **Cart**: Client-side cart using React Context + localStorage persistence

## Key Design Decisions
- Cart managed entirely on the client side with localStorage for persistence
- Backend serves as a proxy to avoid exposing WooCommerce API credentials to the client
- Checkout redirects to WordPress (grilloservices.com/checkout/) to preserve Elementor Pro custom checkout
- Brand colors: Primary green #22884E, Accent green #30973A, Blue links #1572DD
- Font: Rubik (Google Fonts)

## Environment Variables
- `WORDPRESS_URL` - Base URL of the WordPress site (default: https://www.grilloservices.com)
- `WC_CONSUMER_KEY` - WooCommerce REST API Consumer Key (secret)
- `WC_CONSUMER_SECRET` - WooCommerce REST API Consumer Secret (secret)

## API Routes
- `GET /api/products` - List products (supports: per_page, page, orderby, search, category_slug, featured, include)
- `GET /api/products/slug/:slug` - Get single product by slug
- `GET /api/products/:id` - Get single product by ID
- `GET /api/categories` - List product categories
- `GET /api/search?q=term` - Search products
- `POST /api/create-order` - Create WooCommerce order from cart items, returns checkout URL
- `GET /api/health` - Health check with WC configuration status

## Pages
- `/` - Homepage with hero, winter products, categories, featured products
- `/shop` - All products catalog with sorting and pagination
- `/category/:slug` - Category-filtered product listing
- `/product/:slug` - Product detail page with images, description, add to cart
- `/cart` - Shopping cart with checkout redirect to WordPress
- `/search?q=term` - Product search results

## Checkout Flow
- When user clicks "Proceed to Checkout", the frontend calls POST /api/create-order with cart items
- Server builds a checkout URL with `grillo_clear_cart=1` and all cart items as query params
- WP plugin (`grillo-headless-cart.php`) clears the existing WP cart and adds only the items from the React app
- Main window redirects to full Elementor Pro checkout with correct items — shipping, scheduling, and payment preserved
- No popups, no new windows/tabs — works reliably on mobile and avoids popup blockers
- Cart items persist in localStorage (not cleared on checkout redirect)

## WordPress Plugin
- `wordpress-plugin/grillo-headless-cart.php` must be installed on the WP site
- Processes `grillo_clear_cart=1` URL parameter: empties cart, then adds items from `grillo_items[]` params
- Install: Upload to `wp-content/plugins/` and activate, or paste contents into theme's `functions.php`

## Recent Changes
- 2026-02-07: Checkout uses WP plugin to clear cart + add items → full Elementor Pro checkout preserved
- 2026-02-07: Homepage updated to early spring theme with topsoil, mulch, and compost essentials for warm-weather shoppers
- 2026-02-07: Product images changed to scale-to-fit (no cropping), natural aspect ratio
- 2026-02-07: Product grids changed to 3-column layout
- 2026-02-06: Initial build - headless WooCommerce frontend with full e-commerce flow
