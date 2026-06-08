import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, NestedSwiperData } from "@/data/bonusUi/Carousel";
import Image from "next/image";
import { Col } from "reactstrap";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const NestedSwiper = () => {
  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.NestedSwiper}>
        <Swiper className="mySwiper swiper-h" spaceBetween={50} pagination={{ clickable: true }} modules={[Pagination]}>
          <SwiperSlide>
            <Image
              src={`${ImagePath}/slider/7.jpg`}
              alt="Vertical_Slider"
              className="d-block w-100 img-navbar"
              width={100}
              height={100}
              unoptimized
            />
          </SwiperSlide>
          <SwiperSlide>
            <Swiper
              className="mySwiper swiper-h"
              direction={"vertical"}
              spaceBetween={50}
              pagination={{ clickable: true }}
              modules={[Pagination]}
            >
              {NestedSwiperData.map((item, index) => (
                <SwiperSlide key={index}>
                  <Image
                    src={`${ImagePath}/slider/${item}.jpg`}
                    alt="Vertical_Slider"
                    className="d-block w-100 img-navbar"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </SwiperSlide>
          <SwiperSlide>
            <Image
              src={`${ImagePath}/slider/3.jpg`}
              alt="Vertical_Slider"
              className="d-block w-100 img-navbar"
              width={100}
              height={100}
              unoptimized
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              src={`${ImagePath}/slider/4.jpg`}
              alt="Vertical_Slider"
              className="d-block w-100 img-navbar"
              width={100}
              height={100}
              unoptimized
            />
          </SwiperSlide>
        </Swiper>
      </CommonCardWrapper>
    </Col>
  );
};

export default NestedSwiper;
