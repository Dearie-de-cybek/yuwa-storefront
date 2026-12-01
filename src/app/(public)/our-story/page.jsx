import OurStory from '@/views/story/OurStory';
import { getStory } from '@/server/storeCatalog';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const story = await getStory();
  return {
    title: `${story.heroTitle} ${story.heroAccent} · YUWA`,
    description: story.heroBody,
  };
}

export default async function Page() {
  const story = await getStory();
  return <OurStory story={story} />;
}
