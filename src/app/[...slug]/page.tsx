import Header from '@/app/components/header/header';
import HeroBanner from '@/app/components/heroBanner/heroBanner';
import Carousel from '@/app/components/carousel/carousel';
import RichText from '@/app/components/richText/richText';
import Promo from '@/app/components/promo/promo';
import Footer from '@/app/components/footer/footer';
import { fetchFromContentful } from "@/app/libs/fetchData";
import { GetNavigationPagesResponse, GetPageSingleResponse } from "@/app/types";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

export const revalidate = 60;

const GET_NAVIGATION = `
  query {
    pageCollection(where: { slug_not: "home" }) {
      items {
        sys {
          id
        }
        title
        slug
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

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  
  const resolvedParams = await params;
  const slug = resolvedParams?.slug?.join('/') ?? 'home';
  console.log('Slug:', slug);

  const navigationData = await fetchFromContentful<GetNavigationPagesResponse>(GET_NAVIGATION);
  const { pageCollection } = await fetchFromContentful<GetPageSingleResponse>(GET_PAGE_BY_SLUG, { slug });
  const page = pageCollection?.items?.[0] ?? null;
  const components = page?.componentsCollection?.items ?? [];

  console.log(components);

  return (
    <>
      <main>
        <Header logo="Company name" navigationEntries={navigationData.pageCollection.items ?? []}></Header>
        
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

        <Footer logo="Company name" navigationEntries={navigationData.pageCollection.items ?? []}></Footer>

      </main>
    </>
  );
}