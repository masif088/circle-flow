import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, IndividualIntervalData } from "@/data/bonusUi/Carousel";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Col } from "reactstrap";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const IndividualInterval = () => {
  const swiperRef = useRef<{ swiper: SwiperType } | null>(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiperInstance = swiperRef.current.swiper;

    const updateAutoplayDelay = () => {
      const currentSlideIndex = swiperInstance.realIndex;
      const currentInterval = IndividualIntervalData[currentSlideIndex].interval;

      if (swiperInstance.params.autoplay && typeof swiperInstance.params.autoplay === "object") {
        swiperInstance.params.autoplay.delay = currentInterval;
        swiperInstance.autoplay.stop();
        swiperInstance.autoplay.start();
      }
    };

    swiperInstance.on("slideChange", updateAutoplayDelay);

    return () => {
      swiperInstance.off("slideChange", updateAutoplayDelay);
    };
  }, []);

  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.IndividualInterval}>
        <Swiper
          ref={swiperRef}
          modules={[Autoplay, Navigation]}
          navigation
          loop
          autoplay={{ delay: IndividualIntervalData[0].interval }}
          slidesPerView={1}
        >
          {IndividualIntervalData.map((item, index) => (
            <SwiperSlide key={index}>
              <div>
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

export default IndividualInterval;
