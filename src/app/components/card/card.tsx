import Link from "next/link";
import Image from 'next/image';
import card from "./card.module.scss";
import type { CardProps } from "../../types";

export default function Card({ title, slug, coverImage, excerpt, author }: CardProps) {
  
  try {
    return (
      <article className={card.card}>
        {title &&
            <Link href={slug} className={card.card__link}>
                <h2 className={card.card__title}>
                    {title}
                </h2>
            </Link>
        }
        {coverImage &&
            <Image
                src={coverImage?.url || ''}
                width={1280}
                height={717}
                alt={coverImage?.description || coverImage?.fileName || 'Image'}
                className={`${card.card__image} responsive-img`}
            />
        }
        {excerpt && <p>{excerpt}</p>}

         {author && <p>{author.name}</p>}
      </article>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
