import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Href, ImagePath } from "@/constants";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";
import { NftItems } from "@/data/dashboard/Nft";

const TrendingBids = () => {
  return (
    <Col xl="6" className="box-col-12">
      <Card>
        <CardHeader className="card-no-border">
          <h5>Trending Bids</h5>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="slider-wrapper arrow-round">
            <div className="swiper-button-next next"></div>
            <div className="swiper-button-prev prev"></div>

            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={3}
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
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1750: {
                  spaceBetween: 24,
                },
              }}
            >
              {NftItems.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="product-card">
                    <div className="product-image">
                      <Image className="img-fluid" src={`${ImagePath}/${item.productImage}`} alt="nft" width={100} height={100} unoptimized />
                      <a className="author-img" href={Href}>
                        <Image className="img-fluid" src={`${ImagePath}/${item.authorImage}`} alt="author" width={30} height={30} unoptimized />
                      </a>
                    </div>
                    <div className="product-nft-content">
                      <h6 className="f-14">{item.title}</h6>
                      <p className="f-12 f-light mb-2">
                        Owned by <span className="font-primary">{item.owner}</span>
                      </p>
                      <ul>
                        <li>
                          <span className="f-12 f-light">Auction Time</span>
                          <span className="d-block f-light f-w-500 timer">
                            <span className="me-1">
                              <span className="hours"></span>
                              <span>h</span>
                            </span>
                            <span className="me-1">
                              <span className="minutes"></span>
                              <span>m</span>
                            </span>
                            <span>
                              <span className="seconds"></span>
                              <span>s</span>
                            </span>
                          </span>
                        </li>
                        <li>
                          <span className="f-12 f-light">Current Bid</span>
                          <span className="d-block f-light f-w-500">0.15 ETH</span>
                        </li>
                      </ul>
                      <Button color="light-primary" className="bg-light-primary font-primary w-100 mt-3" href={Href}>
                        Place a Bid
                      </Button>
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

export default TrendingBids;
