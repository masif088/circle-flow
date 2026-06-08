import { ImagePath, Likes, MyProfileTitle, View } from "@/constants";
import Image from "next/image";
import { useState } from "react";
import CountUp from "react-countup";
import { Button, Card, CardBody, Collapse } from "reactstrap";
import HeaderWithIcon from "../../HeaderWithIcon";
import MessagesAndNotification from "./MessagesAndNotification";
import SocialGroup from "./SocialGroup";

const MyProfileClass = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card>
      <HeaderWithIcon Heading={MyProfileTitle} isOpen={isOpen} setIsOpen={setIsOpen} />
      <Collapse isOpen={isOpen}>
        <CardBody className="socialprofile filter-cards-view">
          <div className="d-flex">
            <Image
              className="img-50 img-fluid m-r-20 rounded-circle"
              src={`${ImagePath}/dashboard-11/user/7.jpg`}
              alt="user"
              width={100}
              height={100}
              unoptimized
            />
            <MessagesAndNotification />
          </div>
          <div className="social-btngroup d-flex">
            <Button color="primary" className="text-center">
              {Likes}
            </Button>
            &nbsp;
            <Button color="light" className="text-center ms-2">
              {View}
            </Button>
          </div>
          <div className="likes-profile text-center">
            <h5>
              <span>
                <CountUp end={884} />
              </span>
            </h5>
          </div>
          <div className="text-center">35 New Likes This Week</div>
          <div className="customers text-center social-group">
            <SocialGroup />
          </div>
          <Image
            className="img-fluid mt-xl-5 mt-4 w-100"
            alt="timeline"
            src={`${ImagePath}/social-app/timeline-3.png`}
            width={100}
            height={100}
            unoptimized
          />
        </CardBody>
      </Collapse>
    </Card>
  );
};

export default MyProfileClass;
