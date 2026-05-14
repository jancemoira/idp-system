/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    allowedDevOrigins: ['192.168.1.30'],
  },
  output: 'export', 
};

module.exports = nextConfig;