/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ['images.pexels.com'],
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig