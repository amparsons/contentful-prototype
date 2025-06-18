'use client';

import Card from '@/app/components/card/card';
import carousel from "./carousel.module.scss";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import type { CarouselProps } from "../../types";

export default function Carousel({ slides }: CarouselProps) {
  
  try {
    return (
      <>
        <div className="u-wrapper">
          <div className={carousel.carousel}>
            <Swiper
                spaceBetween={30}
                loop={true}
                grabCursor={true}
                pagination={{ clickable: true }}
                navigation
                modules={[Pagination, Navigation]}
                className={carousel.carousel__slider}
                breakpoints={{
                  0: {
                    slidesPerView: 1.5, // small screens
                  },
                  480: {
                    slidesPerView: 1.5,
                  },
                  768: {
                    slidesPerView: 2.5,
                  },
                  1024: {
                    slidesPerView: 3.5,
                  },
                  1280: {
                    slidesPerView: 4.5,
                  },
                }}
                
              >
                {slides.map((slide, index) => (
                  <SwiperSlide key={`${slide.slug ?? 'slide'}-${index}`} className={carousel.carousel__slide}>
                    <Card
                      title={slide.title ?? ''}
                      slug={slide.slug ?? ''}
                      coverImage={slide.coverImage}
                      excerpt={slide.excerpt ?? ''}
                      author={slide.author}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
