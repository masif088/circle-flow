import { ImagePath } from "@/constants";
import Image from "next/image";
import { useEffect, useState } from "react";
import Clock from "react-clock";
import { Badge, Card, CardBody, Col } from "reactstrap";

const WelcomeCard = () => {
  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setValue(new Date());
    }, 1000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <Col xxl="4" sm="6" className="box-col-6">
      <Card className="profile-box">
        <CardBody>
          <div className="d-flex media-wrapper justify-content-between">
            <div className="flex-grow-1">
              <div className="greeting-user">
                <h2 className="f-w-600">Welcome Emay Walter!</h2>
                <p>Here whats happing in your account today</p>
                <div className="whatsnew-btn">
                  <a className="btn btn-outline-white" href="user_profile" target="_blank">
                    View Profile
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="clockbox">
                <Clock value={value} renderNumbers={false} size={45} />
                <Badge color="transparent" className="f-10 pt-2 px-0">
                  {value.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </Badge>
              </div>
            </div>
          </div>

          <div className="cartoon">
            <Image className="img-fluid common-img-size" src={`${ImagePath}/dashboard/cartoon.svg`} alt="vector women with leptop" width={100} height={100} unoptimized />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default WelcomeCard;
