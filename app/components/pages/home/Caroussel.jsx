"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import radioVerdonLogo from "@/public/images/radioLogo/logo-radio-verdon.png/";
import radioSainteBaumeLogo from "@/public/images/radioLogo/logo-rsb.png/";
import radioCBLogo from "@/public/images/radioLogo/logo-rcb.png/";
import radioMetropoleLogo from "@/public/images/radioLogo/logo-radio-metropole.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

// import required modules
import { Autoplay } from "swiper/modules";

export default function Caroussel() {
  return (
    <>
      <Swiper
        slidesPerView={3}
        breakpoints={{
          768: { slidesPerView: 3 },
          480: { slidesPerView: 2 },
          0: { slidesPerView: 1 },
        }}
        spaceBetween={0}
        className="mySwiper"
        modules={[Autoplay]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      >
        <SwiperSlide>
          <Image src={radioVerdonLogo} height={100} width={"auto"} alt="" />
          {/* <p>
            Lundis et Jeudis: 11h15 <br /> Mardis et Vendredis : 17h35
          </p> */}
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={radioSainteBaumeLogo}
            height={100}
            width={"auto"}
            alt=""
          />
          {/* <p>
            Mercredis 16h <br /> Samedis 11h
          </p> */}
        </SwiperSlide>
        <SwiperSlide>
          <Image src={radioCBLogo} height={100} width={"auto"} alt="" />
          {/* <p>Mardis et Vendredis : 11h15</p> */}
        </SwiperSlide>
        <SwiperSlide>
          <Image src={radioMetropoleLogo} height={100} width={"auto"} alt="" />
          {/* <p>
            Mardis et dimanches :<br /> Entre 11h30 et 11h45
          </p> */}
        </SwiperSlide>
      </Swiper>
    </>
  );
}
