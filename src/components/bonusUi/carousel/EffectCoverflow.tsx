import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Carousel";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import { Col } from "reactstrap";
import { EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const EffectCoverflowSlider = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.EffectCoverflowSlider}>
        <Swiper
          effect={"coverflow"}
          loop={true}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          coverflowEffect={{ rotate: 50, stretch: 0, depth: 100, modifier: 1, slideShadows: true }}
          pagination={true}
          modules={[EffectCoverflow, Pagination]}
          className="mySwiper coverflow-slider"
        >
          {dynamicNumber(10).map((item, index) => (
            <SwiperSlide key={index}>
              <Image
                src={`${ImagePath}/slider/${item + 1}.jpg`}
                alt="Vertical_Slider"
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

export default EffectCoverflowSlider;
