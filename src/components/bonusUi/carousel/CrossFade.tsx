import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, CrossFadeDataList } from "@/data/bonusUi/Carousel";
import Image from "next/image";
import { useState } from "react";
import { Col } from "reactstrap";
import { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const CrossFade = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.CrossFade}>
        <Swiper
          modules={[Autoplay, EffectFade, Navigation]}
          effect="fade"
          speed={1000}
          navigation
          loop
          autoplay={{ delay: 2000 }}
          slidesPerView={1}
          onSlideChange={(swiper: SwiperType) => setActiveIndex(swiper.realIndex)}
        >
          {CrossFadeDataList?.map((item, index) => (
            <SwiperSlide key={index}>
              <div className={`carousel-item ${index === activeIndex ? "active" : ""}`}>
                <Image
                  src={`${ImagePath}/${item.image}`}
                  alt="drawing-room"
                  className="d-block w-100 img-navbar"
                  width={100}
                  height={100}
                  unoptimized
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </CommonCardWrapper>
    </Col>
  );
};

export default CrossFade;
