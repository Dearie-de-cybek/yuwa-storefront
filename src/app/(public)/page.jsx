import HomePage from '@/views/home/HomePage';
import { findProducts, getOccasions, getStory, getCommunity } from '@/server/storeCatalog';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [{ products }, occasionSummary, story, communityPosts] = await Promise.all([
    findProducts({ status: 'ACTIVE', featured: 'true', limit: 6 }),
    getOccasions(),
    getStory(),
    getCommunity(),
  ]);

  return (
    <HomePage
      featured={products}
      occasionSummary={occasionSummary}
      story={story}
      communityPosts={communityPosts}
    />
  );
}
