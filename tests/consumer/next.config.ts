import type { NextConfig } from "next";

// Mesma configuração do app Members, mais o que o kit exige (transpilePackages).
const nextConfig: NextConfig = {
  basePath: "/members",
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["genova-church-ui"],
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
