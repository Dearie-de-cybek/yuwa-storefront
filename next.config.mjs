const storeApiOrigin = process.env.STORE_API_ORIGIN;
if (process.env.VERCEL === '1' && !storeApiOrigin) {
  throw new Error('Set STORE_API_ORIGIN to the HTTPS URL of the commerce API before deploying to Vercel.');
}

if (storeApiOrigin) {
  const url = new URL(storeApiOrigin);
  const local = ['localhost', '127.0.0.1'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) ||
      url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('STORE_API_ORIGIN must be an HTTPS origin without credentials or a path.');
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    if (!storeApiOrigin) return [];
    const destination = new URL('/api/:path*', storeApiOrigin).href;
    return { beforeFiles: [{ source: '/api/:path*', destination }], afterFiles: [], fallback: [] };
  },
  // Keep native/server-only packages out of the bundle so they load at runtime.
  serverExternalPackages: ['@prisma/client', 'bcryptjs', 'resend', 'cloudinary'],
};

export default nextConfig;
