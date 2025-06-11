import Card from '@/app/components/card/card';
import carousel from "./carousel.module.scss";
import type { CarouselProps } from "../../types";

export default function Carousel({ slides }: CarouselProps) {
  
  try {
    return (
      <section className={carousel.carousel}>
        <div className="u-wrapper">
            {slides.map((slide, index) => {
           
                return (
                <div key={slide.slug || index} className={carousel.carousel__slide}>
                    <Card key={index} title={slide.title ?? ''} slug={slide.slug ?? ''} coverImage={slide.coverImage} excerpt={slide.excerpt ?? ''} author={slide.author}  />
                </div>
                );
            })}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
