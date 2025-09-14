"use client";

import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { imgArray } from "@/app/components/utils/saint-marc-picture";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { FreeMode, Navigation, Thumbs } from "swiper/modules";

export default function PhototequeComponent() {
  console.log(imgArray);

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <>
      <Swiper
        modules={[Thumbs]}
        thumbs={{ swiper: thumbsSwiper }}
        spaceBetween={10}
        slidesPerView={1}
        className="swipperRestaurent"
      >
        {imgArray.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image.imgUrl}
              alt={image.alt}
              className="w-full h-auto object-cover rounded-lg"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Swiper des miniatures */}
      <Swiper
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        watchSlidesProgress
        className="thumbsSwiper"
      >
        {imgArray.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image.imgUrl}
              alt={image.alt}
              className="w-full h-auto object-cover border border-gray-300 rounded cursor-pointer"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
