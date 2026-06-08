import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, FreeMode } from "swiper/modules";
import { NFTCollectionsList } from "@/data/dashboard/Nft";
import Image from "next/image";
import { ImagePath } from "@/constants";
import type { Swiper as SwiperType } from "swiper";
import CommonDropdown from "../default/CommonDropdown";
import { Card, CardBody, CardHeader, Col } from "reactstrap";

const NFTCollections = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <Col xxl="4" className="order-xxl-0 order-sm-1 box-col-12 box-ord-1">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>NFT Collections</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 nft-collection">
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={12}
            slidesPerView={3}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="gallery-thumbs swiper-container"
          >
            {NFTCollectionsList.map((item) => (
              <SwiperSlide key={item.id}>
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/${item.image}`}
                  alt="nft"
                  width={100}
                  height={100}
                  unoptimized
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <Swiper
            loop={true}
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[Navigation, Thumbs]}
            className="gallery-top swiper-container"
          >
            {NFTCollectionsList.map((item) => (
              <SwiperSlide key={item.id}>
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/${item.image}`}
                  alt="nft"
                  width={100}
                  height={100}
                  unoptimized
                />
                <div className="nft-user-info">
                  <div className="common-space">
                    <h5>{item.title}</h5>
                    <div>
                      <i className="icon-heart me-1"></i>
                      <span>{item.likes}</span>
                    </div>
                  </div>
                  <div className="user-desc">
                    <span>{item.items}</span>
                    <i className="fa fa-circle"></i>Created by
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/${item.creatorImage}`}
                      alt="creator"
                      width={100}
                      height={100}
                      unoptimized
                    />
                    {item.creator}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </CardBody>
      </Card>
    </Col>
  );
};

export default NFTCollections;
