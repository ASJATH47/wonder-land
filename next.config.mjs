/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve modern formats where the browser supports them.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
