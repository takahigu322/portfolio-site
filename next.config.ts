import type { NextConfig } from "next"

// Set by the GitHub Actions workflow: "/<repo-name>" for project pages, "" for <user>.github.io.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
