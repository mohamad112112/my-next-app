/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
      },
      {
        protocol: 'https',
        hostname: 'images.app.goo.gl', // <-- هذا الجديد
      },
      {
        protocol: 'https',
        hostname: 'th.bing.com', // ✅ أضفه هنا
      },
    ],
  },
  devIndicators: {
    appIsrStatus: true,
    buildActivity: true,
    buildActivityPosition: "bottom-right",
  },
  experimental: {
    serverActions: true,
    after:true,
    // ppr: 'incremental', ← احذف هذا السطر إذا لم تستخدم Canary
  },
  webpack: (config, { isServer }) => {
    return config;
  },
};

module.exports = nextConfig;
