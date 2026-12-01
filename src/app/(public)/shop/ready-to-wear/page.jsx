import Shop from '@/views/shop/Shop';
import { findProducts } from '@/server/storeCatalog';
import { mapProductList } from '@/lib/product';

export const metadata = { title: 'Ready-to-Wear · YUWA' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const { products } = await findProducts({ status: 'ACTIVE', limit: 100 });
  return <Shop products={products.map(mapProductList)} />;
}
