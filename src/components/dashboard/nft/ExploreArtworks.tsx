import React from "react";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Categories } from "@/data/dashboard/Nft";
import Image from "next/image";
import { Href, ImagePath } from "@/constants";

const ExploreArtworks = () => {
  return (
    <Col sm="12">
      <Card>
        <CardHeader className="card-no-border pb-3">
          <h5>Explore Artworks</h5>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="slider-wrapper arrow-round">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={5}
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
                400: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                1100: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 3,
                  spaceBetween: 12,
                },
                1400: {
                  slidesPerView: 4,
                },
                1530: {
                  slidesPerView: 5,
                },
                1890: {
                  slidesPerView: 5,
                  spaceBetween: 24,
                },
              }}
            >
              {Categories.map((item, index) => (
                <SwiperSlide key={index}>
                  <a className="category-box" href={Href}>
                    <Image src={`${ImagePath}/${item.img}`} alt={item.alt} width={100} height={100} unoptimized />
                    <h6>{item.title}</h6>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ExploreArtworks;
