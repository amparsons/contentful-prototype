import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { fetchFromContentful } from '@/app/libs/fetchDataContentful';
import { GetPostSingleResponse } from '@/app/types';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import blogPost from "./blogPost.module.scss";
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

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const postData = await fetchFromContentful<GetPostSingleResponse>(GET_POST_BY_SLUG, { slug });
  const post = postData.postCollection?.items?.[0];

  const croppedUrl = post.coverImage?.url + '?w=1400&h=600&fit=fill&f=top';

  console.log(post, 'post results');

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className={blogPost.blogPost}  itemScope itemType="https://schema.org/BlogPosting">
        <header>
          <h1 className={blogPost.blogPost__title}  itemProp="headline">{post.title}</h1>
          <p>
            By <span itemProp="author" itemScope itemType="https://schema.org/Person">
            <span itemProp="name">Annemarie Parsons</span>
            </span> on <time itemProp="datePublished" dateTime="2025-06-28">June 28, 2025</time>
          </p>
        </header>
        <div itemProp="image" itemScope itemType="https://schema.org/ImageObject">
          <Image
              src={croppedUrl || ''}
              width={1400}
              height={600}
              alt={post.coverImage?.description || post.coverImage?.fileName || 'Image'}
              className={`${blogPost.blogPost__image} responsive-img`}
          />
          <meta itemProp="url" content="https://images.ctfassets.net/example.jpg" />
          <meta itemProp="width" content="1280" />
          <meta itemProp="height" content="720" />
        </div>
        <div className={blogPost.blogPost__body} itemProp="articleBody">
          {post.content && documentToReactComponents(post.content.json)}
        </div>
      </article>
    </>
  );
}