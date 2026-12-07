/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: false,
  images: {
    domains: [
      "images.byt.com",
      "bayut-production.s3.eu-central-1.amazonaws.com",
    ],
    
  }
}

module.exports = nextConfig
