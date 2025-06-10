import Header from '@/app/components/header/header';
import HeroBanner from '@/app/components/heroBanner/heroBanner';
import { fetchFromContentful } from "@/app/libs/fetchData";
import { GetNavigationPagesResponse, GetPageSingleResponse } from "@/app/types";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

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
                fileName
                description
                url
              }
              bannerTitle
              bannerText
            }

            ... on ContentTypeRichText {
              richTextEditor {
                json
              }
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

  console.log(page);
  console.log(components);

  return (
    <>
      <main>
        <Header logo="Company name" navigationEntries={navigationData.pageCollection.items ?? []}></Header>
        fdgfgdff

        {components.map((component, index) => {
          switch (component.__typename) {
            case 'HeroBanner':
              return (
                  <HeroBanner key={index} title={component.bannerTitle || ''} text={component.bannerText || ''} image={component?.bannerImage ?? []} />
              );
          }
        })}

      </main>
    </>
  );
}