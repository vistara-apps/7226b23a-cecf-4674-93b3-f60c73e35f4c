/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'api.openai.com'],
    unoptimized: true
  },
  serverExternalPackages: ['pino', 'pino-pretty']
};

export default nextConfig;
