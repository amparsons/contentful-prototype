import Image from 'next/image';
import heroBanner from "./heroBanner.module.scss";
import type { HeroBannerProps } from "../../types";

export default function HeroBanner({ title, text, image }: HeroBannerProps) {
  try {
    return (
      <section className={heroBanner.header} role="banner">
      	{image &&
          <Image
              src={image?.url || ''}
              width={1280}
              height={717}
              alt={image?.description || image?.fileName || 'Image'}
              className={heroBanner.heroBanner__image}
          />
        }
      </section>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
