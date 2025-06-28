import { fetchFromContentful } from '@/app/libs/fetchData';
import { GetPostSingleResponse } from '@/app/types';
import Header from '@/app/components/header/header';
import Footer from '@/app/components/footer/footer';
import { notFound } from 'next/navigation';
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

export const revalidate = 60;

const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: String!) {
    postCollection(where: { slug: $slug }, limit: 1) {
      items {
        title
        slug
        content {
          json
        }
        coverImage {
          url
        }
        author {
          name
        }
        date
      }
    }
  }
`;

export default async function Post({ params }: { params: { slug: string } }) {
  console.log('Post page rendered for slug:', params.slug);
  const slug = params.slug ?? '';

  const postData = await fetchFromContentful<GetPostSingleResponse>(GET_POST_BY_SLUG, { slug });
  const post = postData.postCollection?.items?.[0];

  console.log(post, 'post results');

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header logo="Company name" navigationEntries={[]} />
      <main key={slug} style={{ color: 'black', opacity: 1, visibility: 'visible' }}>
        <h1>{post.title}</h1>
        {/* Render your post content here */}
      </main>
      <Footer logo="Company name" navigationEntries={[]} />
    </>
  );
}