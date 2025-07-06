import { fetchFromShopify } from "@/app/libs/fetchDataShopify";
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

export default async function Shop({ params }: { params: { handle: string } }) {

  const { handle } = await params;

  const data = await fetchFromShopify<{
    productByHandle: any;
  }>(GET_PRODUCT_BY_HANDLE, {
    handle
  });

  const product = data.productByHandle;

  if (!product) return notFound();

  const mediaImage = product.media.edges.find((m: any) => m.node.image)?.node.image;
  const variant = product.variants.edges[0]?.node;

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