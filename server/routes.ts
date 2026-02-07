import type { Express } from "express";
import { createServer, type Server } from "http";
import { log } from "./index";

const WP_URL = process.env.WORDPRESS_URL || "https://www.grilloservices.com";
const WC_KEY = process.env.WC_CONSUMER_KEY || "";
const WC_SECRET = process.env.WC_CONSUMER_SECRET || "";

function getWcAuth(): string {
  if (!WC_KEY || !WC_SECRET) return "";
  return `consumer_key=${WC_KEY}&consumer_secret=${WC_SECRET}`;
}

async function wcFetch(endpoint: string, params: Record<string, string> = {}) {
  const auth = getWcAuth();
  const queryParams = new URLSearchParams(params);
  if (auth) {
    queryParams.append("consumer_key", WC_KEY);
    queryParams.append("consumer_secret", WC_SECRET);
  }
  const separator = queryParams.toString() ? "?" : "";
  const url = `${WP_URL}/wp-json/wc/v3/${endpoint}${separator}${queryParams.toString()}`;

  log(`WC API: ${endpoint}`, "woocommerce");

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    log(`WC API Error ${response.status}: ${errorText.substring(0, 200)}`, "woocommerce");
    throw new Error(`WooCommerce API error: ${response.status}`);
  }

  return response.json();
}

async function wcFetchWithHeaders(endpoint: string, params: Record<string, string> = {}) {
  params.consumer_key = WC_KEY;
  params.consumer_secret = WC_SECRET;

  const queryParams = new URLSearchParams(params);
  const separator = queryParams.toString() ? "?" : "";
  const url = `${WP_URL}/wp-json/wc/v3/${endpoint}${separator}${queryParams.toString()}`;

  log(`WC API: ${endpoint}`, "woocommerce");

  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const errorText = await response.text();
    log(`WC API Error ${response.status}: ${errorText.substring(0, 200)}`, "woocommerce");
    throw new Error(`WooCommerce API error: ${response.status}`);
  }

  const data = await response.json();
  return {
    data,
    total: parseInt(response.headers.get("x-wp-total") || "0", 10),
    totalPages: parseInt(response.headers.get("x-wp-totalpages") || "0", 10),
  };
}

async function wpFetch(endpoint: string, params: Record<string, string> = {}) {
  const queryParams = new URLSearchParams(params);
  const separator = queryParams.toString() ? "?" : "";
  const url = `${WP_URL}/wp-json/wp/v2/${endpoint}${separator}${queryParams.toString()}`;

  log(`WP API: ${endpoint}`, "wordpress");

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    log(`WP API Error ${response.status}: ${errorText.substring(0, 200)}`, "wordpress");
    throw new Error(`WordPress API error: ${response.status}`);
  }

  return response.json();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/products", async (req, res) => {
    try {
      const params: Record<string, string> = {
        per_page: (req.query.per_page as string) || "12",
        page: (req.query.page as string) || "1",
        status: "publish",
      };

      if (req.query.orderby) {
        const orderby = req.query.orderby as string;
        if (orderby === "price-desc") {
          params.orderby = "price";
          params.order = "desc";
        } else {
          params.orderby = orderby;
        }
      }

      if (req.query.search) {
        params.search = req.query.search as string;
      }

      if (req.query.category_slug) {
        const categories = await wcFetch("products/categories", {
          slug: req.query.category_slug as string,
        });
        if (categories && categories.length > 0) {
          params.category = categories[0].id.toString();
        }
      }

      if (req.query.category) {
        params.category = req.query.category as string;
      }

      if (req.query.include) {
        params.include = req.query.include as string;
      }

      if (req.query.featured === "true") {
        params.featured = "true";
      }

      const result = await wcFetchWithHeaders("products", params);
      res.set("x-wp-total", String(result.total));
      res.set("x-wp-totalpages", String(result.totalPages));
      res.json(result.data);
    } catch (error: any) {
      log(`Products error: ${error.message}`, "api");
      res.status(500).json({ message: "Failed to fetch products", error: error.message });
    }
  });

  app.get("/api/products/slug/:slug", async (req, res) => {
    try {
      const products = await wcFetch("products", {
        slug: req.params.slug,
        status: "publish",
      });

      if (!products || products.length === 0) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json(products[0]);
    } catch (error: any) {
      log(`Product slug error: ${error.message}`, "api");
      res.status(500).json({ message: "Failed to fetch product", error: error.message });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await wcFetch(`products/${req.params.id}`);
      res.json(product);
    } catch (error: any) {
      log(`Product error: ${error.message}`, "api");
      res.status(500).json({ message: "Failed to fetch product", error: error.message });
    }
  });

  app.get("/api/products/:id/variations", async (req, res) => {
    try {
      const variations = await wcFetch(`products/${req.params.id}/variations`, {
        per_page: "100",
      });
      res.json(variations);
    } catch (error: any) {
      log(`Variations error: ${error.message}`, "api");
      res.status(500).json({ message: "Failed to fetch variations", error: error.message });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const params: Record<string, string> = {
        per_page: (req.query.per_page as string) || "100",
        hide_empty: "true",
      };

      if (req.query.parent) {
        params.parent = req.query.parent as string;
      }

      const categories = await wcFetch("products/categories", params);
      res.json(categories);
    } catch (error: any) {
      log(`Categories error: ${error.message}`, "api");
      res.status(500).json({ message: "Failed to fetch categories", error: error.message });
    }
  });

  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.json([]);
      }

      const products = await wcFetch("products", {
        search: query,
        per_page: "20",
        status: "publish",
      });
      res.json(products);
    } catch (error: any) {
      log(`Search error: ${error.message}`, "api");
      res.status(500).json({ message: "Search failed", error: error.message });
    }
  });

  app.post("/api/create-order", async (req, res) => {
    try {
      const { items } = req.body;

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      const lineItems = items.map((item: { product_id: number; quantity: number; variation_id?: number }) => {
        const lineItem: any = { product_id: item.product_id, quantity: item.quantity };
        if (item.variation_id) lineItem.variation_id = item.variation_id;
        return lineItem;
      });

      try {
        const url = `${WP_URL}/wp-json/wc/v3/orders?consumer_key=${WC_KEY}&consumer_secret=${WC_SECRET}`;
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: "pending",
            line_items: lineItems,
            set_paid: false,
          }),
        });

        if (response.ok) {
          const order = await response.json();
          const checkoutUrl = `${WP_URL}/checkout/order-pay/${order.id}/?pay_for_order=true&key=${order.order_key}`;
          log(`Order created: #${order.id}, redirecting to checkout`, "woocommerce");
          return res.json({ order_id: order.id, checkout_url: checkoutUrl });
        }

        const errorText = await response.text();
        log(`WC order API returned ${response.status}: ${errorText.substring(0, 200)}`, "woocommerce");
      } catch (wcError: any) {
        log(`WC order API error: ${wcError.message}`, "woocommerce");
      }

      log("Falling back to add-to-cart URL approach", "woocommerce");
      const queryParts = items.map(
        (item: { product_id: number; quantity: number }) =>
          `add-to-cart[]=${item.product_id}&quantity[]=${item.quantity}`
      );
      const firstItem = items[0];
      let cartUrl: string;
      if (items.length === 1) {
        cartUrl = `${WP_URL}/checkout/?add-to-cart=${firstItem.product_id}&quantity=${firstItem.quantity}`;
      } else {
        cartUrl = `${WP_URL}/?add-to-cart=${firstItem.product_id}&quantity=${firstItem.quantity}`;
      }

      res.json({
        checkout_url: cartUrl,
        fallback: true,
        all_items: items.map((item: { product_id: number; quantity: number }) => ({
          add_url: `${WP_URL}/?add-to-cart=${item.product_id}&quantity=${item.quantity}`,
          product_id: item.product_id,
          quantity: item.quantity,
        })),
      });
    } catch (error: any) {
      log(`Create order error: ${error.message}`, "api");
      res.status(500).json({ message: "Failed to create order", error: error.message });
    }
  });

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      wordpress_url: WP_URL,
      wc_configured: !!(WC_KEY && WC_SECRET),
    });
  });

  return httpServer;
}
