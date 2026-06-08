import { ImagePath } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import Slider from "react-slick";
import { Card, CardBody, Col } from "reactstrap";
const InnerImageZoom = dynamic(() => import("react-inner-image-zoom"), { ssr: false });

const ImageSlider = () => {
  const { productItem } = useAppSelector((state) => state.product);
  const [nav1, setNav1] = useState<Slider | null>(null);
  const [nav2, setNav2] = useState<Slider | null>(null);

  const settingsMain = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    asNavFor: nav2 || undefined,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  const settingsThumbs = {
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: nav1 || undefined,
    dots: false,
    centerMode: false,
    swipeToSlide: true,
    focusOnSelect: true,
    arrows: false,
  };

  return (
    <Col xxl="4" md="6" className="box-col-6">
      <Card>
        <CardBody>
          <Slider {...settingsMain} ref={(slider) => setNav1(slider)}>
            {productItem?.map((item) =>
              item.variants.map((items, id) => (
                <div className="item" key={id}>
                  <InnerImageZoom
                    className="img-fluid common-img-size"
                    src={`${ImagePath}/ecommerce/${items.images}`}
                    width={500}
                    height={420}
                    zoomType="hover"
                  />
                </div>
              ))
            ) || "No product Found"}
          </Slider>

          <Slider {...settingsThumbs} ref={(slider) => setNav2(slider)}>
            {productItem?.map((item) =>
              item.variants.map((items, id) => (
                <div key={id}>
                  <Image
                    width={110}
                    height={120}
                    src={`${ImagePath}/ecommerce/${items.images}`}
                    alt="img"
                    className="img-fluid rounded-4 p-1"
                    unoptimized
                  />
                </div>
              ))
            )}
          </Slider>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ImageSlider;
