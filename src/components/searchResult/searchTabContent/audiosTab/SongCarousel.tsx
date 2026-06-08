"use client";
import { ImagePath } from "@/constants";
import { SongsList } from "@/data/SearchResult";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Col } from "reactstrap";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";


const SongCarousel = () => {
  const [preview,setPreview] = useState<boolean>(false);

 useEffect(() => {
   const checkLayout = () => {
     const hasBox = document.body.classList.contains("box-layout");
     setPreview(hasBox);
   };

   checkLayout();

   const observer = new MutationObserver(() => {
     checkLayout();
   });

   observer.observe(document.body, {
     attributes: true,
     attributeFilter: ["class"],
   });

   return () => observer.disconnect();
 }, []);


  return (
    <Col xs="12">
      <div className="common-title px-0">
        <h5>Your Top Songs </h5>
      </div>
      <div className="slider-wrapper arrow-round">
        <button className="next swiper-button-next"></button>
        <button className="prev swiper-button-prev"></button>

        <Swiper
          className="audio-slider"
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={preview ? 3 : 5}
          navigation={{
            nextEl: ".next",
            prevEl: ".prev",
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={false}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 12,
            },
            655: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            992: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1014: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1530: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
            1750: {
              spaceBetween: 20,
            },
          }}
        >
          {SongsList.map((song) => (
            <SwiperSlide key={song.id}>
              <div className="audio-card">
                <div className="audio-image">
                  <Image src={`${ImagePath}/${song.image}`} alt={song.title} className="w-full h-40 object-cover" width={100} height={100} unoptimized />
                </div>
                <div className="audio-content">
                  <div className="flex-grow-1">
                    <h6>{song.title}</h6>
                    <span>{song.subtitle}</span>
                  </div>
                  <div className="flex-shrink-0">
                    {!song.svgIcon ? 
                    <i className={song.icon} />
                  : <SvgIcon iconId={song.svgIcon}/> }
                    <i className="fa fa-heart" />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Col>
  );
};

export default SongCarousel;
