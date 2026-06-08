import { ImagePath } from "@/constants";
import Image from "next/image";
import { Card, CardBody, Col } from "reactstrap";
import CommentsBox from "../newUserClass/CommentsBox";
import LikeContent from "../newUserClass/LikeContent";
import NewUsersSocial from "../newUserClass/NewUsersSocial";
import SocialChat from "./SocialChat";

const NewUserClass2 = () => {
  return (
    <Col sm="12">
      <Card>
        <CardBody>
          <NewUsersSocial />
          <Image
            className="img-fluid w-100"
            alt="user12"
            src={`${ImagePath}/social-app/timeline-2.png`}
            width={100}
            height={100}
            unoptimized
          />
          <div className="timeline-content">
            <p>
              The only way to do something in depth is to work hard. I&lsquo;ve always thought of the T-shirt as the
              Alpha of the fashion alphabet. My breakfast is very important. Everything I do is a matter of heart, body
              and soul.
            </p>
            <LikeContent />
            <SocialChat />
            <CommentsBox />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default NewUserClass2;
