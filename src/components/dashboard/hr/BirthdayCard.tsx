import { ImagePath } from "@/constants";
import { BirthdayUsers } from "@/data/dashboard/Hr";
import Image from "next/image";
import { Card, CardBody, Col } from "reactstrap";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const BirthdayCard = () => {
  return (
    <Col xxl="4" sm="5" className="box-col-5">
      <Card className="bhd-user-cards">
        <CardBody>
          <div className="birthday-cards text-center">
            <h5>Today&apos;s Birthday !!!</h5>

            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              navigation={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              loop={true}
            >
              {BirthdayUsers.map((user, index) => (
                <SwiperSlide key={index}>
                  <div className="birthday-usercard">
                    <div className="btd-user">
                      <Image
                        className="img-fluid"
                        src={`${ImagePath}/${user.image}`}
                        alt="Birthday user"
                        width={100}
                        height={100}
                        unoptimized
                      />
                      <div className="verified-user">
                        <i className="fa fa-check"></i>
                      </div>
                    </div>
                    <h5>{user.name}</h5>
                    <h6 className="f-w-400">{user.designation}</h6>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="send-wishes btn-hover-effect">
              <span className="f-14 f-w-500">Send Wishes</span>
              <i className="fa fa-chevron-right ms-auto"></i>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default BirthdayCard;
