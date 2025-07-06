import Image from 'next/image';
import { fetchFromShopify } from "@/app/libs/fetchDataShopify";
import type { GetShopifyProductByHandle } from "@/app/types";
import ProductDescription from '@/app/components/shared/productDescription';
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

  const productImages = product.media.edges.filter(edge => edge.node.__typename === 'MediaImage' && edge.node.image).map(edge => edge.node.image);
  const firstImageHero = productImages[0];
  //const variant = product.variants.edges[0]?.node;
  
  const croppedHeroUrl = firstImageHero?.url + '&width=1400&height=465&crop=center';
  console.log(productImages);
  
  return (
    <>
      <article className={shopPage.shopPage}>

        {firstImageHero && (
          <Image
            src={croppedHeroUrl || ''}
            alt={firstImageHero.altText || 'Product image hero'}
            width={1400}
            height={465}
            className={`${shopPage.shopPage__image} responsive-img`}
          />
        )}

        <h1 className={shopPage.shopPage__productName}>{product.title}</h1>
        <ProductDescription html={product.descriptionHtml} />

        {productImages && productImages.map((image, index) => {
          if (!image?.url) return null;

            return (
              <Image
                key={index}
                src={image.url}
                alt={image.altText || 'Product image'}
                width={1280}
                height={717}
                className="responsive-img"
              />
            );
          })}
       
        
      </article>
    </>
  );
}