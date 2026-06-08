import { ImagePath } from "@/constants";
import Image from "next/image";
import { Card, CardBody, Col } from "reactstrap";
import CommentsBox from "./CommentsBox";
import LikeContent from "./LikeContent";
import NewUsersSocial from "./NewUsersSocial";
import SocialChat from "./SocialChat";

const NewUserClass = () => {
  return (
    <Col sm="12">
      <Card>
        <CardBody>
          <NewUsersSocial />
          <Image
            className="img-fluid w-100"
            alt="timeline"
            src={`${ImagePath}/social-app/timeline-1.png`}
            width={100}
            height={100}
            unoptimized
          />
          <div className="timeline-content">
            <p>
              She is a certified personal trainer and nutritionist who uses her blog as a place to share cooking ideas,
              training photos, and inspirational messages for other fitness fans.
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

export default NewUserClass;
