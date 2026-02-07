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
- Backend returns add-to-cart URLs for each item and the normal checkout URL
- Frontend opens a small popup window (first-party context for grilloservices.com) that:
  1. Navigates through each add-to-cart URL to populate the WP cart
  2. Sets WP session cookies properly (popups are first-party unlike iframes)
  3. After all items are added, popup closes and main window redirects to checkout
- This preserves the full checkout experience: shipping options, delivery scheduling, payment methods
- Cart is cleared from the React app only after all items are added (before redirect)
- Note: WooCommerce Store API is available with CORS for potential future direct cart management

## Recent Changes
- 2026-02-07: Checkout flow rewritten - popup-based cart transfer replaces broken iframe bridge
- 2026-02-07: Homepage updated to Father's Day theme with curated backyard project products
- 2026-02-07: Product images changed to scale-to-fit (no cropping), natural aspect ratio
- 2026-02-07: Product grids changed to 3-column layout
- 2026-02-06: Initial build - headless WooCommerce frontend with full e-commerce flow
