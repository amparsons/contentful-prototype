import shopPage from "./shopPage.module.scss";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

export const revalidate = 60;

export default async function Shop() {
 
  return (
    <>
      <article className={shopPage.shopPage}>
        Shop
      </article>
    </>
  );
}