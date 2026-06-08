import { BuyNow, DontMissOut, ImagePath, NotificationText, SomethingYouLove } from "@/constants";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Col } from "reactstrap";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const NotificationSlider = () => {
  const notificationSliderOption = {
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    vertical: true,
    variableWidth: false,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
  };

  return (
    <Col xxl={5} xl={6} lg={5} md={4} sm={3} className="left-header p-0">
      <Slider {...notificationSliderOption} className="notification-slider o-hidden">
        <div className="d-flex h-100 ">
          <Image src={`${ImagePath}/giftools.gif`} alt="gif" width={26} height={26} unoptimized />
          <h6 className="mb-0 f-w-400">
            <span className="font-primary">{DontMissOut}</span>
            <span className="f-light">{NotificationText}</span>
          </h6>
          <i className="icon-arrow-top-right f-light"></i>
        </div>

        <div className="d-flex h-100 ">
          <Image src={`${ImagePath}/giftools.gif`} alt="gif" width={26} height={26} unoptimized />
          <h6 className="mb-0 f-w-400">
            <span className="f-light">{SomethingYouLove}</span>
          </h6>
          <Link className="ms-1" href="https://1.envato.market/3GVzd" target="_blank">
            {BuyNow}
          </Link>
        </div>
      </Slider>
    </Col>
  );
};

export default NotificationSlider;
