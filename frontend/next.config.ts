import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statik dışa aktarma: tüm site saf HTML/CSS/JS olarak `out/` klasörüne üretilir,
  // herhangi bir ücretsiz statik barındırma servisine (Netlify Drop, Cloudflare Pages
  // vb.) yüklenebilir. Sunucu gerektirmez.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
