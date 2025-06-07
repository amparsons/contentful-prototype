import Header from '@/app/components/header/header';
import { fetchFromContentful } from "@/app/libs/fetchData";
import { GetNavigationPagesResponse } from "@/app/types";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

const GET_NAVIGATION = `
  query {
    pageCollection {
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

export default async function Home() {

  const navigationData = await fetchFromContentful<GetNavigationPagesResponse>(GET_NAVIGATION);

  return (
    <>
      <main>
        <Header logo="Annemarie Parsons" navigationEntries={navigationData.pageCollection.items ?? []}></Header>
        fdgfg
      </main>
    </>
  );
}