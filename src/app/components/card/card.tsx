import Link from "next/link";
import Image from 'next/image';
import card from "./card.module.scss";
import type { CardProps } from "../../types";

export default function Card({ title, slug, coverImage, excerpt, author }: CardProps) {
  console.log(slug);
  try {
    return (
      <article className={card.card}>
        
        {coverImage &&
            <Link href={`/post/${slug}`} className={card.card__link}>
              <div className={card.card__imageWrap}>
                <Image
                    src={coverImage?.url || ''}
                    width={1280}
                    height={717}
                    alt={coverImage?.description || coverImage?.fileName || 'Image'}
                    className={`${card.card__image} responsive-img`}
                />
              </div>
            </Link>
            
        }
        
        {title &&
          <Link href={`/post/${slug}`} className={card.card__link}>
              <h2 className={card.card__title}>
                  {title}
              </h2>
          </Link>
        }
        {excerpt && <p className={card.card__excerpt}>{excerpt}</p>}
        {author && <p className={card.card__author}>By: {author.name}</p>}
      </article>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
