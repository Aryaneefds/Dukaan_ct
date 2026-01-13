/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow external images from Unsplash (for product images)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
    // Optimize images for mobile
    deviceSizes: [320, 420, 768, 1024],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
  
  // Compiler optimizations
  compiler: {
    // Remove console.log in production
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Enable React strict mode for better development experience
  reactStrictMode: true,
};

export default nextConfig;
