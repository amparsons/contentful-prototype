import HeroBanner from '@/app/components/heroBanner/heroBanner';
import Carousel from '@/app/components/carousel/carousel';
import RichText from '@/app/components/richText/richText';
import Promo from '@/app/components/promo/promo';
import { fetchFromContentful } from "@/app/libs/fetchDataContentful";
import { fetchFromShopify } from "@/app/libs/fetchDataShopify";
import { GetShopifyProducts, GetPageSingleResponse } from "@/app/types";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

import Link from 'next/link';

export const revalidate = 60;

const GET_PRODUCTS = `
  query GetProducts {
    products(first: 10) {
      edges {
        node {
          id
          title
          handle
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
    }
  }
`;

const GET_PAGE_BY_SLUG = `
  query GetPageBySlug($slug: String!) {
    pageCollection(where: { slug: $slug }, limit: 1) {
      items {
        title
        slug
        componentsCollection {
          items {
            __typename
            ... on HeroBanner {
              bannerImage {
                url
                fileName
                description
                width
                height
              }
              bannerTitle
              bannerText
            }
            
            ... on ContentTypeRichText{
              richTextEditor {
                json
              }
            }
            
            ... on Carousel {
              leftAlign
              slideCollection(limit: 6) {
                ... on CarouselSlideCollection {
                  items {
                    ... on Post {
                      title
                      slug
                      coverImage {
                        url
                        fileName
                        description
                        width
                        height
                      }
                      excerpt
                      date
                      author {
                        name
                      }
                    }
                  }
                }
              }
            }
            
            ... on Promo {
              centreText
              title
              richTextEditor {
                json
              }
              backgroundColour
              backgroundImage {
                contentType
                description
                fileName
                height
                size
                title
                url
                width
              }
              textColour
            }
          }
        }
      }
    }
  }
`;

export default async function Page() {
  
  const slug = 'home';

  const { pageCollection } = await fetchFromContentful<GetPageSingleResponse>(GET_PAGE_BY_SLUG, { slug });
  const page = pageCollection?.items?.[0] ?? null;
  const components = page?.componentsCollection?.items ?? [];

  const shopifyProducts = await fetchFromShopify<GetShopifyProducts>(GET_PRODUCTS);
  const productItems = shopifyProducts?.products?.edges.map(edge => edge.node) ?? [];

  return (
    <>
      {productItems.map((product, index) => {
        return (
          <div key={index}>
            <Link href={`/shop/${product.handle}`}>
              <h2>{product.title}</h2>
            </Link>
          </div>
        )
      })}

      {components.map((component, index) => {
        switch (component.__typename) {
          case 'HeroBanner':
            if (!component.bannerImage) return null;
            console.log('HeroBanner image data:', component.bannerImage);
            return (
                <HeroBanner key={index} title={component.bannerTitle || ''} text={component.bannerText || ''} image={component.bannerImage} />
            );
          case 'ContentTypeRichText':
            return (
                <RichText key={index} text={component.richTextEditor?.json} />
            );
          case 'Carousel':
            return (
                <Carousel key={index} alignLeft={component.leftAlign}  slides={component.slideCollection?.items ?? []} />
            );
          case 'Promo':
            return (
                <Promo key={index} centre={component.centreText} title={component.title || ''} text={component.richTextEditor?.json} backgroundColour={component.backgroundColour || ''} backgroundImage={component.backgroundImage} textColour={component.textColour} />
            );
        }
      })}
    </>
  );
}