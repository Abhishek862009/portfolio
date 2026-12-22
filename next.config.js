// YT Saver is a Python app that people run on their own device (Windows, Android with Termux,
// Linux, Mac). Its code lives in its own repo (github.com/Abhishek862009/yt-saver). The site only
// hosts its page (/apps/yt-saver) and the setup guide, so nothing here has to forward to a server.

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    // /hisaab is the app itself. The page meant for search is /apps/hisaab,
    // so tell Google which one is the main version, using a header so the
    // app's own HTML file stays untouched.
    const security = [
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      // A full script-src policy needs per-request nonces with Next.js, so for now only the directives that
      // are safe without them: no framing, no plugins, and forms may only post to this site or Formspree.
      {
        key: 'Content-Security-Policy',
        value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io",
      },
    ];
    return [
      { source: '/:path*', headers: security },
      {
        source: '/hisaab',
        headers: [
          { key: 'Link', value: '<https://www.arvish.xyz/apps/hisaab>; rel="canonical"' },
        ],
      },
      {
        source: '/hisaab/index.html',
        headers: [
          { key: 'Link', value: '<https://www.arvish.xyz/apps/hisaab>; rel="canonical"' },
        ],
      },
    ];
  },
  // Old addresses keep working and pass their search ranking to the new ones (one hop, no chains).
  async redirects() {
    // Renamed posts first, so an old prefixed address goes straight to the final page in ONE hop.
    const renamed = [
      ['/blog/bidevlink-5-things-every-exporter-website-needs', '/blog/arvish-infotech-5-things-every-exporter-website-needs'],
      ['/blog/who-is-arvish-abhishek-founder-of-bidevlink', '/about'],
      ['/blog/who-is-arvish-abhishek-founder-of-arvish-infotech', '/about'],
    ];
    const oldPrefixes = ['/arvishinfotech', '/arvish-infotech', '/bidevlink'];
    const oneHop = oldPrefixes.flatMap((prefix) =>
      renamed.map(([from, to]) => ({ source: `${prefix}${from}`, destination: to, permanent: true }))
    );
    return [
      ...oneHop,
      { source: '/arvishinfotech', destination: '/', permanent: true },
      { source: '/arvishinfotech/:path*', destination: '/:path*', permanent: true },
      { source: '/arvish-infotech', destination: '/', permanent: true },
      { source: '/arvish-infotech/:path*', destination: '/:path*', permanent: true },
      { source: '/bidevlink', destination: '/', permanent: true },
      { source: '/bidevlink/:path*', destination: '/:path*', permanent: true },
      { source: '/blog/bidevlink-5-things-every-exporter-website-needs', destination: '/blog/arvish-infotech-5-things-every-exporter-website-needs', permanent: true },
      { source: '/blog/who-is-arvish-abhishek-founder-of-bidevlink', destination: '/about', permanent: true },
      { source: '/blog/who-is-arvish-abhishek-founder-of-arvish-infotech', destination: '/about', permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Hisaab is a standalone static page in public/hisaab. Next does not
      // serve a folder's index.html on its own, so map the clean URL to it.
      { source: '/hisaab', destination: '/hisaab/index.html' },
      { source: '/demo-salon', destination: '/demo-salon/index.html' },
    ];
  },
};

module.exports = nextConfig;
