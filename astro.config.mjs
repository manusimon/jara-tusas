import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";

const siteUrl = process.env.SITE_URL;
const indexable = process.env.SITE_INDEXABLE === "true";

if (siteUrl) {
  const url = new URL(siteUrl);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("SITE_URL debe ser el origen HTTPS del sitio, sin ruta ni parámetros.");
  }
}

if (indexable && !siteUrl) {
  throw new Error("SITE_INDEXABLE=true requiere SITE_URL.");
}

if (indexable && process.env.MENU_APPROVED !== "true") {
  throw new Error("No se puede indexar la carta de demostración. Confirma la carta real antes de establecer MENU_APPROVED=true.");
}

export default defineConfig({
  output: "static",
  site: siteUrl,
  trailingSlash: "always",
  server: { host: "127.0.0.1" },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwind()] },
});
