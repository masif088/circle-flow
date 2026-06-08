import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";
import { AuctionList } from "@/data/dashboard/Nft";
import Image from "next/image";
import { Href, ImagePath } from "@/constants";
import Countdown, { CountdownRenderProps } from "react-countdown";
import SvgIcon from "@/utils/SvgIcon";

const LiveAuctions = () => {
  const renderer = ({ days, hours, minutes, seconds }: CountdownRenderProps) => {
    return (
      <span>
        {days}:{hours}:{minutes}:{seconds}
      </span>
    );
  };
  return (
    <Col xs="12">
      <Card className="live-auction-wrapper">
        <CardHeader className="card-no-border">
          <h5>Live Auctions</h5>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="slider-wrapper arrow-round">
            <div className="swiper-button-next next"></div>
            <div className="swiper-button-prev prev"></div>

            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={5}
              navigation={{
                nextEl: ".next",
                prevEl: ".prev",
              }}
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
                480: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                992: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
                1750: {
                  spaceBetween: 20,
                },
              }}
            >
              {AuctionList.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="product-card">
                    <div className="product-image">
                      <Image className="img-fluid" src={`${ImagePath}/${item.productImg}`} alt={item.title} width={300} height={200} unoptimized />
                      <a className="author-img" href={Href}>
                        <Image className="img-fluid" src={`${ImagePath}/${item.authorImg}`} alt="author" width={35} height={35} unoptimized />
                      </a>
                    </div>
                    <div className="product-nft-content">
                      <h6 className="f-14">{item.title}</h6>
                      <div className="d-flex justify-content-between mb-2">
                        <p className="f-14 c-o-light">
                          High Bid
                          <span className="f-w-500 f-14 ps-1 text-black">{item.highBid}</span>
                        </p>
                        <div className="d-flex align-items-center">
                          <Image className="me-1" src={`${ImagePath}/dashboard-6/nft.png`} alt="nft icon" width={15} height={20} unoptimized />
                          <span className="f-w-600">{item.eth}</span>
                        </div>
                      </div>
                      <div className="common-flex">
                        <Button color="light-primary" className="bg-light-primary font-primary" type="button">
                          <span className="common-align">
                            <SvgIcon iconId="stop-watch" />
                            <span className="f-light f-w-500 timer">
                              <Countdown date={Date.now() + index * 24 * 60 * 60 * 1000} renderer={renderer} />
                            </span>
                          </span>
                        </Button>
                        <Button color="light-primary" className="bg-light-primary font-primary f-w-500" href={Href}>
                          Place a Bid
                        </Button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default LiveAuctions;
