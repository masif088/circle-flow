import React from "react";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Href, ImagePath } from "@/constants";
import { ShopCategories } from "@/data/dashboard/Pos";

const ProductCategories = () => {
  return (
    <Col xl="12">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Product Categories</h5>
            <div className="card-header-right-btn">
              <a className="c-o-light" href="products_list">
                View All
              </a>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="slider-wrapper arrow-round">
            <Swiper
              className="shop-category-slider"
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={9}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              loop={true}
              breakpoints={{
                0: {
                  slidesPerView: 2,
                  spaceBetween: 12,
                },
                400: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                500: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 5,
                  spaceBetween: 20,
                },
                1100: {
                  slidesPerView: 6,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 12,
                },
                1235: {
                  slidesPerView: 5,
                  spaceBetween: 12,
                },
                1400: {
                  slidesPerView: 6,
                },
                1530: {
                  slidesPerView: 8,
                },
                1890: {
                  slidesPerView: 9,
                  spaceBetween: 5,
                },
              }}
            >
              {ShopCategories.map((item, index) => (
                <SwiperSlide key={index}>
                  <a className="shop-box" href={Href}>
                    <Image src={`${ImagePath}/${item.image}`} alt={item.title} width={50} height={50} unoptimized />
                  </a>
                  <span className="m-t-10 category-title f-w-500 text-gray">{item.title}</span>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ProductCategories;
