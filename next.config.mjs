const isDev = process.env.NODE_ENV !== 'production';
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://datafa.st https://www.googletagmanager.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://*.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' https://datafa.st https://*.datafa.st https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Let legacy URLs (including trailing slashes) reach the one-hop 301 rules.
  // Proxy retains trailing-slash normalization for the other page routes.
  skipTrailingSlashRedirect: true,
  images: {
    // Narrower candidates avoid rounding small screens up to a 750px poster.
    deviceSizes: [480, 640, 672, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [{
      // These filenames are editable: cache briefly, never mark them immutable.
      source: '/:asset(.*\\.(?:png|jpg|jpeg|webp|avif|svg|gif|mp4|webm|vtt))',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }, {
      // Baseline browser protections for every response: HSTS enforces HTTPS,
      // framing is limited to this site, and CSP allowlists first-party assets
      // plus the documented analytics providers.
      source: '/:path*',
      headers: [
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        { key: 'Content-Security-Policy', value: contentSecurityPolicy },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      ],
    }];
  },
  async redirects() {
    const arrasHost = [{ type: 'host', value: '(arras\\.yashashwi\\.me|tryarras\\.tech|www\\.tryarras\\.tech)' }];
    const siteHosts = [{ type: 'host', value: '(.*\\.)?yashashwi\\.me' }];
    return [
      {
        source: '/faqs',
        has: arrasHost,
        destination: 'https://tryarras.tech/faq',
        statusCode: 301,
      },
      ...['/arras', '/puremac/arras'].map(base => ({
        source: `${base}/security-privacy`,
        has: siteHosts,
        destination: 'https://tryarras.tech/security',
        statusCode: 301,
      })),
      // Old privacy paths go straight to the policy in one hop.
      ...['/arras', '/puremac/arras'].flatMap(base => ['privacy', 'privacy-policy'].map(path => ({
        source: `${base}/${path}`,
        has: siteHosts,
        destination: 'https://tryarras.tech/security',
        statusCode: 301,
      }))),
      ...['/arras', '/puremac/arras'].map(base => ({
        source: `${base}/faqs`,
        has: siteHosts,
        destination: 'https://tryarras.tech/faq',
        statusCode: 301,
      })),
      {
        source: '/security-privacy',
        has: arrasHost,
        destination: 'https://tryarras.tech/security',
        statusCode: 301,
      },
      ...['/privacy', '/privacy-policy'].map(source => ({
        source,
        has: arrasHost,
        destination: 'https://tryarras.tech/security',
        statusCode: 301,
      })),
      ...['/refund', '/refunds'].map(source => ({
        // Refunds are handled by Apple; support explains how to ask.
        source,
        has: arrasHost,
        destination: 'https://tryarras.tech/support#updates',
        statusCode: 301,
      })),
      {
        // Prevent duplicate HTTP 200 pages under /puremac/arras on tryarras.tech while
        // keeping static media assets under /puremac/arras/* directly reachable.
        source: '/puremac/arras/:path((?!.*\\.(?:png|jpg|jpeg|webp|avif|svg|gif|mp4|webm|vtt|ico)$).*[^/])?',
        has: arrasHost,
        destination: 'https://tryarras.tech/:path*',
        statusCode: 301,
      },
      {
        // Arras now has its own canonical host. Keep every legacy path as a
        // direct permanent redirect so crawlers never see duplicate content.
        source: '/arras/:path*',
        has: siteHosts,
        destination: 'https://tryarras.tech/:path*',
        statusCode: 301,
      },
      {
        // Public media already lives at this path. Redirect pages only so
        // posters and demos do not pay an extra network round trip.
        source: '/puremac/arras/:path((?!.*\\.(?:png|jpg|jpeg|webp|avif|svg|gif|mp4|webm|vtt)$).*[^/])?',
        has: siteHosts,
        destination: 'https://tryarras.tech/:path*',
        statusCode: 301,
      },
      ...['arras\\.yashashwi\\.me', 'www\\.tryarras\\.tech'].map(host => ({
        source: '/:path((?!api(?:/|$)|_next(?:/|$)|puremac/.*\\.(?:png|jpg|jpeg|webp|avif|svg|gif|mp4|webm|vtt)$).*)',
        has: [{ type: 'host', value: host }],
        destination: 'https://tryarras.tech/:path*',
        statusCode: 301,
      })),
      {
        // /latest was where this design lived before it replaced the homepage.
        source: '/latest',
        destination: '/',
        permanent: true,
      },
      {
        // Tableau was renamed to Arras in v2.3.1; old links must keep resolving.
        // Both shapes: the path under the main site, and the bare path as served
        // on puremac.yashashwi.me.
        source: '/puremac/tableau',
        destination: 'https://tryarras.tech',
        statusCode: 301,
      },
      {
        source: '/tableau',
        destination: 'https://tryarras.tech',
        statusCode: 301,
      },
      {
        source: '/stats',
        destination: 'https://vercel.com/yashashwi-singhanias-projects/website/analytics',
        permanent: false, // Keep false so you can change it later if needed
      },
    ];
  },
};

export default nextConfig;
