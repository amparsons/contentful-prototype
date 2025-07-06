import { fetchFromShopify } from "@/app/libs/fetchDataShopify";
import type { GetShopifyProductByHandle } from "@/app/types";
import { notFound } from "next/navigation";
import shopPage from "./shopPage.module.scss";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

export const revalidate = 60;

const GET_PRODUCT_BY_HANDLE = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      descriptionHtml
      media(first: 5) {
        edges {
          node {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
      variants(first: 5) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

export default async function Shop({ params }: { params: Promise<{ handle: string }> }) {

  const { handle } = await params;

  const data = await fetchFromShopify<GetShopifyProductByHandle>(
    GET_PRODUCT_BY_HANDLE,
    { handle }
  );

  const product = data.productByHandle;

  if (!product) return notFound();

  console.log(product);
  
  return (
    <>
      <article className={shopPage.shopPage}>
        Shop
        {product.title}
      </article>
    </>
  );
}