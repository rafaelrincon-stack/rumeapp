/** @type {import('next').NextConfig} */
const STATIC_EXPORT = process.env.STATIC_EXPORT === "true";

const nextConfig = {
  // Exportación estática SOLO cuando STATIC_EXPORT=true (Cloudflare Pages).
  // Sin la variable (p.ej. en Netlify) se comporta igual que antes.
  ...(STATIC_EXPORT ? { output: "export" } : {}),
  // Servir AVIF/WebP automáticamente en <Image> — reduce ~70% vs PNG.
  images: {
    unoptimized: STATIC_EXPORT,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Compresión gzip en el servidor.
  compress: true,
  // Menos ruido en headers.
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // Quitar console.log en prod (mantiene error/warn).
  compiler: {
    removeConsole: { exclude: ["error", "warn"] },
  },
};

export default nextConfig;
