import Page from '@/app/[...slug]/page';

export default function HomePage() {
  // You can simulate slug = 'home' to stop repeating call in page.tsx as we have in src/app/[...slug]/page.tsx
  return <Page params={{ slug: ['home'] }} />;
}