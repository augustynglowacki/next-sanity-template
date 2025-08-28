import withBundleAnalyzer from '@next/bundle-analyzer';

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    inlineCss: true,
  },
  images: {
    qualities: [80],
    minimumCacheTTL: 31536000,
    deviceSizes: [
      363, 400, 448, 540, 640, 660, 720, 750, 1080, 1200, 1920, 2048, 3840,
    ],
    imageSizes: [
      16, 32, 48, 64, 96, 108, 120, 128, 150, 180, 256, 355, 400, 430, 504, 640,
      750, 860, 1080, 1200, 1300, 1500, 1920, 2048, 3840,
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: `
              default-src 'self' https:;
              script-src 'self' 'unsafe-inline' 'unsafe-eval' https:;
              style-src 'self' 'unsafe-inline' https:;
              img-src 'self' data: blob: https:;
              font-src 'self' https:;
              connect-src 'self' https:;
              frame-src 'self' https:;
              frame-ancestors 'self' ${process.env.NEXT_PUBLIC_SANITY_STUDIO_URL};
              object-src 'none';
              base-uri 'self';
              form-action 'self' https:;
            `.replace(/\s+/g, ' ').trim()
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload'
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin'
          }
        ]
      }
    ];
  },
  webpack(config) {
    // Add rule to handle .svg files
    config.module?.rules?.push({
      test: /\.svg$/i,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            icon: true,
          },
        },
      ],
    });

    return config;
  },
};

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true' && process.env.NODE_ENV === 'production',
});

export default bundleAnalyzer(nextConfig);
