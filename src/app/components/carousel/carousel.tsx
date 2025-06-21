'use client';

import { useRef } from 'react';
import Card from '@/app/components/card/card';
import carousel from "./carousel.module.scss";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import type { CarouselProps } from "../../types";

export default function Carousel({ alignLeft, slides }: CarouselProps) {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  
  try {
    return (
      <>
        <div className="u-wrapper">
          <div className={`${carousel.carousel} ${alignLeft ? carousel['carousel--left-align'] : ''}`}>
            <div className={carousel.carousel__wrap}>
              <i ref={prevRef} className={`zmdi zmdi-arrow-left ${carousel.carousel__iconLeft}`}></i>
              <i ref={nextRef} className={`zmdi zmdi-arrow-right ${carousel.carousel__iconRight}`}></i>
              <Swiper
                  spaceBetween={30}
                  loop={true}
                  grabCursor={true}
                  pagination={{ clickable: true }}
                  modules={[Pagination, Navigation]}
                  className={carousel.carousel__slider}
                  navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  }}
                  onInit={(swiper) => {
                    if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
                      swiper.params.navigation.prevEl = prevRef.current;
                      swiper.params.navigation.nextEl = nextRef.current;
                      swiper.navigation.init();
                      swiper.navigation.update();
                    }
                  }}
                  
                  breakpoints={{
                    0: {
                      slidesPerView: 1.5, // small screens
                      ...(alignLeft ? { initialSlide: 0, centeredSlides: false } : {}),
                    },
                    480: {
                      slidesPerView: 1.5,
                      ...(alignLeft ? { initialSlide: 0, centeredSlides: false } : {}),
                    },
                    768: {
                      slidesPerView: 2.5,
                      ...(alignLeft ? { initialSlide: 0, centeredSlides: false } : {}),
                    },
                    1024: {
                      slidesPerView: 3.5,
                      ...(alignLeft ? { initialSlide: 0, centeredSlides: false } : {}),
                    },
                    1280: {
                      slidesPerView: 4.5,
                      ...(alignLeft ? { initialSlide: 0, centeredSlides: false } : {}),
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
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
