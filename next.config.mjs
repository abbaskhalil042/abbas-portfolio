/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets verification builds use a separate folder so they never clash with a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Keep previously shared résumé links working.
      { source: "/my-resume.pdf", destination: "/abbas-khalil-resume.pdf", permanent: true },
      { source: "/skills", destination: "/#skills", permanent: true },
    ];
  },
};

export default nextConfig;
