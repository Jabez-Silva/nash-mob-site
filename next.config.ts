import type { NextConfig } from "next";

/**
 * Vitrine estática para o GitHub Pages.
 * BASE_PATH vem do workflow ("/nash-mob-site" no endereço do Pages; vazio com domínio próprio).
 */
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default config;
