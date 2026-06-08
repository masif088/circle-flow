import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AutoPlayVariantData, CardHeaderData } from "@/data/bonusUi/Carousel";
import Image from "next/image";
import { Col } from "reactstrap";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const AutoPlayVariant = () => {
  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.AutoPlayVariant}>
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper swiper-h"
        >
          {AutoPlayVariantData.map((item, index) => (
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
      </CommonCardWrapper>
    </Col>
  );
};

export default AutoPlayVariant;
