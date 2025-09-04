/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'api.openai.com'],
    unoptimized: true
  },
  experimental: {
    serverComponentsExternalPackages: ['pino', 'pino-pretty']
  }
};

export default nextConfig;
