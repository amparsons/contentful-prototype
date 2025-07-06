import Link from 'next/link';
import productList from "./productList.module.scss";
import type { ProductListProps } from "../../types";

export default function ProductList({ products }: ProductListProps) {
  
  try {
    return (
      <section className={productList.productList} role="banner">
        <div className="u-wrapper">

            {products.map((product) => (
                <article key={product.id}>
                    <Link href={`/shop/${product.handle}`}>
                        <h2>{product.title}</h2>
                        <p>{product.variants.edges[0]?.node.price.amount} {product.variants.edges[0]?.node.price.currencyCode}</p>
                    </Link>
                </article>
            ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
