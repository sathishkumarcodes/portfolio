import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Preview builds (drafts included) go to a separate directory so they can never be
  // mistaken for, or deployed as, the production build. See lib/visibility.ts.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // Substack post images
    remotePatterns: [
      { protocol: "https", hostname: "substackcdn.com" },
      { protocol: "https", hostname: "substack-post-media.s3.amazonaws.com" },
      { protocol: "https", hostname: "*.substack.com" },
    ],
  },
  poweredByHeader: false,
};

export default nextConfig;
