import type { NextConfig } from 'next';
import type { Configuration as WebpackConfiguration } from 'webpack'; // For typing the config object

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (
    config: WebpackConfiguration,
    { isServer }: { isServer: boolean } // Destructure isServer from options
  ) => {
    if (!isServer) {
      // Ensure resolve and fallback objects exist if they don't
      config.resolve = config.resolve || {};
      config.resolve.fallback = config.resolve.fallback || {};
      
      // Prevent bundling of 'async_hooks' on the client by aliasing it to false
      config.resolve.fallback.async_hooks = false;
    }

    // Important: return the modified config
    return config;
  },
};

export default nextConfig;
