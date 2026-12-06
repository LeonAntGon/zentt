import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@zentt/ui"],
  turbopack: {
    resolveAlias: {
      "react-native": "react-native-web",
    },
  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "react-native$": require.resolve("react-native-web"),
    };
    return config;
  },
  async redirects() {
    return [
      {
        source: "/dashboard/mensajes",
        destination: "/dashboard/buzon",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/embed/:slug/cabana/:cabanaSlug",
        destination: "/:slug/cabana/:cabanaSlug?embed=1&theme=lanorita",
      },
    ];
  },
  async headers() {
    const isPreview =
      process.env.VERCEL_ENV === "preview" ||
      (process.env.CF_PAGES === "1" && process.env.CF_PAGES_BRANCH !== "main");

    const headers: {
      source: string;
      headers: { key: string; value: string }[];
    }[] = [
      {
        source: "/embed/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' http://localhost:5173 http://127.0.0.1:5173 https://xn--cabaaslanorita-tnb.com https://www.xn--cabaaslanorita-tnb.com",
          },
        ],
      },
    ];

    // Headers de seguridad globales (excepto /embed, que debe poder enmarcarse).
    headers.unshift({
      source: "/((?!embed).*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000",
        },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=(), payment=()",
        },
      ],
    });

    if (isPreview) {
      headers.push({
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      });
    }

    return headers;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "ui.shadcn.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      // Miniaturas de YouTube (video de la landing)
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "http", hostname: "127.0.0.1", port: "8000" },
      // Supabase Storage (URLs públicas y S3-compat)
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "*.storage.supabase.co" },
      // Backend Render (media servido por Django si falla el sync a Supabase)
      { protocol: "https", hostname: "zentt-backend.onrender.com" },
    ],
  },
};

export default nextConfig;
