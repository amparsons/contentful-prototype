import Image from 'next/image';
import heroBanner from "./heroBanner.module.scss";
import type { HeroBannerProps } from "../../types";

export default function HeroBanner({ title, text, image }: HeroBannerProps) {
  
  try {
    return (
      <section className={heroBanner.heroBanner} role="banner">
        <div className="u-wrapper">
          {image &&
            <Image
                src={image?.url || ''}
                width={1280}
                height={717}
                loading="eager"
                fetchPriority="high"
                priority
                alt={image?.description || image?.fileName || 'Image'}
                className={`${heroBanner.heroBanner__image} responsive-img`}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 1280px"
            />
          }
        </div>
        <div className={heroBanner.heroBanner__content}>
          {title &&
            <h1 className={heroBanner.heroBanner__title}>{ title }</h1>
          }
          {text &&
            <p className={heroBanner.heroBanner__text}>
              { text }
            </p>
          }
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
