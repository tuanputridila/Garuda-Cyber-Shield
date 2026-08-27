/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hilangkan tombol/logo Next.js Dev Tools
  devIndicators: false,

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  allowedDevOrigins: [
    "192.168.100.4",
  ],
}

export default nextConfig