import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Carousel";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import { Col } from "reactstrap";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const VerticalSlider = () => {
  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.VerticalSlider}>
        <Swiper
          direction={"vertical"}
          pagination={{ clickable: true }}
          loop
          modules={[Pagination]}
          className="mySwiper swiper-h"
        >
          {dynamicNumber(7).map((item, index) => (
            <SwiperSlide key={index}>
              <Image
                src={`${ImagePath}/slider/${item}.jpg`}
                alt="drawing-room"
                className="d-block w-100 img-navbar"
                width={100}
                height={100}
                unoptimized
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </CommonCardWrapper>
    </Col>
  );
};

export default VerticalSlider;
