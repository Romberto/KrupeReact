// src/components/PreviewSlider.tsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCube, Autoplay } from 'swiper/modules';
// Import Swiper styles


// Импорт изображений
import redChe from "../assets/images/red_che..jpg";
import  redCheMin from "../assets/images/red_che_min..jpg";
import gor from "../assets/images/gor..jpeg";
import gorMin from "../assets/images/gor_min..jpeg";
import perl from "../assets/images/perl..jpeg";
import perlMin from "../assets/images/perl_min..jpeg";

export const Slider: React.FC = () => {
  const slides = [

    { desktop: redChe, mobile: redCheMin, alt: "Красная чечевица" },
    { desktop: gor, mobile: gorMin, alt: "Горох" },
    { desktop: perl, mobile: perlMin, alt: "Перловка" }
  ];

  return (
    <section className="preview py-8 bg-gray-800">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-6">
        {/* Текстовая часть */}
        <div className="lg:w-1/3 text-center lg:text-left">
          <p className="text-2xl lg:text-4xl font-extrabold uppercase text-white pt-5">
            ПЕРЕРАБОТКА, ПОДРАБОТКА, ФАСОВКА
          </p>
          <p className="text-lg lg:text-xl text-gray-300 leading-snug mt-4">
            Зерновых, бобовых, масленичных культур, производство крупы.
          </p>
        </div>

        {/* Слайдер */}
        <div className="lg:w-2/3 w-full">
          <Swiper
            spaceBetween={20}
            slidesPerView={1}
            loop={true} // Зацикливание
            autoplay={{
              delay: 3000, // 3 секунды
              disableOnInteraction: false, // не останавливать при взаимодействии
            }}
            effect={'cube'}
            grabCursor={true}
            cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
            }}
            pagination={true}
            modules={[EffectCube, Autoplay]}
            className="w-full h-full"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index} className="flex justify-center items-center">
                <picture>
                  <source srcSet={slide.desktop} media="(min-width:1024px)" />
                  <img
                    src={slide.mobile}
                    alt={slide.alt}
                    className="w-full h-full object-cover p-1"
                  />
                </picture>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
