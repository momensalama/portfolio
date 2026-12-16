import { withContentCollections } from "@content-collections/next";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isStaticExport = process.env.PORTFOLIO_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  ...(isStaticExport ? {
    output: "export",
    images: { unoptimized: true },
  } : {
    redirects: async () => [
      { source: "/cv", destination: "/Momen-Salama-CV.pdf", permanent: false },
      { source: "/Momen-Salama-Frontend.pdf", destination: "/Momen-Salama-CV.pdf", permanent: false },
      { source: "/opengraph-image", destination: "/momen-salama-full-stack.png", permanent: false },
      { source: "/opengraph-image.png", destination: "/momen-salama-full-stack.png", permanent: false },
    ],
    headers: async () => [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ],
  }),
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
