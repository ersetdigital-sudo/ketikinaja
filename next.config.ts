import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Halaman statis penuh: `npm run build` menghasilkan folder `out/`.
  // Di Vercel tidak ada function, middleware, ISR, atau optimasi gambar yang ikut terhitung.
  output: "export",
  experimental: {
    // CSS ikut di dalam HTML, jadi tidak perlu satu request sendiri.
    inlineCss: true,
    // Situs ini cuma satu halaman, jadi JavaScript digabung sebisanya daripada dipecah kecil-kecil.
    turbopackChunking: {
      minChunkSize: 1_000_000,
      maxMergeChunkSize: 5_000_000,
      maxChunkSize: 0,
      maxChunkCountPerGroup: 1,
      requestCost: 5_000_000,
    },
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
