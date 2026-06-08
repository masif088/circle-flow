import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, WithControlDataList } from "@/data/bonusUi/Carousel";
import Image from "next/image";
import { Col } from "reactstrap";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const WithControls = () => {
  return (
    <Col xl="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.WithControls}>
        <Swiper
          navigation={true}
          modules={[Navigation, Autoplay]}
          spaceBetween={10}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 2000 }}
        >
          {WithControlDataList.map((item, index) => (
            <SwiperSlide key={index}>
              <Image
                src={`${ImagePath}/${item.image}`}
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

export default WithControls;
