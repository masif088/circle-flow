import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, WithCaptionDataList } from "@/data/bonusUi/Carousel";
import Image from "next/image";
import { useState } from "react";
import { Col } from "reactstrap";
import { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const WithCaptions = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.WithCaptions}>
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={true}
          pagination={{ clickable: true }}
          speed={1000}
          spaceBetween={10}
          loop={true}
          slidesPerView={1}
          onSlideChange={(swiper: SwiperType) => setActiveIndex(swiper.realIndex)}
        >
          {WithCaptionDataList?.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className={`carousel-item ${index === activeIndex ? "active" : ""}`}>
                <Image
                  src={`${ImagePath}/${slide.image}`}
                  alt="drawing-room"
                  className="d-block w-100 img-navbar"
                  width={100}
                  height={100}
                  unoptimized
                />
                <div className="carousel-caption d-none d-md-block">
                  <h5>{slide.captionHeader}</h5>
                  <p>{slide.captionText}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </CommonCardWrapper>
    </Col>
  );
};

export default WithCaptions;
