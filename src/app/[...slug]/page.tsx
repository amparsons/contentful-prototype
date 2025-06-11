import Header from '@/app/components/header/header';
import HeroBanner from '@/app/components/heroBanner/heroBanner';
import RichText from '@/app/components/richText/richText';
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
        
        {components.map((component, index) => {
          switch (component.__typename) {
            case 'HeroBanner':
              return (
                  <HeroBanner key={index} title={component.bannerTitle || ''} text={component.bannerText || ''} image={component?.bannerImage ?? []} />
              );
            case 'ContentTypeRichText':
              return (
                  <RichText key={index} text={component.richTextEditor?.json} />
              );
          }
        })}

        {/* <div className="u-wrapper">
          <p>A headless CMS is a content management system that separates the presentation layer (where content is presented) from the backend (where content is managed). A headless CMS allows you to manage content in one place and be able to deploy that content on any digital channel you choose. Separating the frontend from the backend unlocks your content, making it easier for marketers to manage content independently, and for developers to build faster, automate changes, and manage digital at scale.</p>
        </div> */}

      </main>
    </>
  );
}