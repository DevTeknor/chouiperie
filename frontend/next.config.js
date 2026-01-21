console.log('[DEBUG] Loading next.config.js with polling...');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack: (config) => {
    config.watchOptions = {
      poll: 300,
      aggregateTimeout: 300,
      ignored: /node_modules/,
    };
    return config;
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://backend:5000/api/:path*', // Proxy to backend container
      },
      {
        source: '/uploads/:path*',
        destination: 'http://backend:5000/uploads/:path*', // Proxy uploads to backend
      },
    ];
  },
};

module.exports = nextConfig;
