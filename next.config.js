/** @type {import('next').NextConfig} */

// GitHub Pages hosting:
//   - Personal site (https://<user>.github.io): leave NEXT_PUBLIC_BASE_PATH empty
//   - Project site (https://<user>.github.io/<repo>/): set NEXT_PUBLIC_BASE_PATH to "/<repo>"
// Set it before `next build`:
//   NEXT_PUBLIC_BASE_PATH=/my-repo npx next build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,

  // Required for `next build` to emit a fully static site into `out/` for GitHub Pages.
  output: "export",

  // GitHub Pages is a static host — there is no image optimization server.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "source.unsplash.com" }
    ]
  },

  // Strip trailing slashes when NOT hosted under a base path; keep them when we are
  // (GitHub Pages serves project sites better with trailingSlash).
  trailingSlash: true,
  basePath,

  // GitHub Pages doesn't know about SPA routing on 404 — Next's default behaviour of
  // falling back to /404.html is already correct for the static export.
};

module.exports = nextConfig;