import { fetchFromContentful } from '@/app/libs/fetchDataContentful';
import { GetPostSingleResponse } from '@/app/types';
import { notFound } from 'next/navigation';
import shopPage from "./shopPage.module.scss";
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

export default async function Shop() {
 
  return (
    <>
      <article className={shopPage.shopPage}>
        Shop
      </article>
    </>
  );
}