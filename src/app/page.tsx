import Page from '@/app/[...slug]/page';

export default async function HomePage() {
  // Simulate the slug for the homepage
  const params = Promise.resolve({ slug: ['home'] });
  return await Page({ params });
}