import { cache } from 'react';

const origin = process.env.STORE_API_ORIGIN;

async function read(path, { optional = false } = {}) {
  const response = await fetch(new URL(path, origin), {
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  });
  if (optional && response.status === 404) return null;
  if (!response.ok) throw new Error(`Commerce API returned ${response.status} for ${path}`);
  return response.json();
}

export async function findProducts(filters) {
  if (origin) return read(`/api/products?${new URLSearchParams(filters)}`);
  const { findAll } = await import('./services/productService');
  return findAll({ ...filters, status: 'ACTIVE' });
}

export const findProduct = cache(async (id) => {
  if (origin) return read(`/api/products/${encodeURIComponent(id)}`, { optional: true });
  const { findById } = await import('./services/productService');
  return findById(id, { status: 'ACTIVE' });
});

export async function getOccasions() {
  if (origin) return read('/api/catalog/occasions');
  const { occasionSummary } = await import('./services/productService');
  return occasionSummary(['WEDDING', 'PROM', 'DINNER']);
}

export const getStory = cache(async () => {
  if (origin) return read('/api/brand-story');
  const { get } = await import('./services/brandStoryService');
  return get();
});

export async function getCommunity() {
  if (origin) return (await read('/api/community')).posts;
  const { list } = await import('./services/communityService');
  return list();
}
