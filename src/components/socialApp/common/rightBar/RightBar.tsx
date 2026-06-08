import { ImagePath } from "@/constants";
import Image from "next/image";
import { Card, Col, Row } from "reactstrap";
import FollowerCard from "./FollowerCard";
import FollowingsCard from "./FollowingsCard";
import FriendsCard from "./FriendsCard";
import LatestPhotos from "./LatestPhotos";
import ProfileIntroCard from "./ProfileIntroCard";

const RightBar = () => {
  return (
    <Row>
      <Col xl="12" lg="6" className="order-xxl-i box-col-6 xl-50">
        <ProfileIntroCard />
      </Col>
      <Col xl="12" lg="4" md="6" className="order-xxl-iii box-col-6 xl-30">
        <FollowerCard />
      </Col>
      <Col xl="12" lg="4" md="6" className="box-col-6 order-xxl-iv xl-30">
        <FollowingsCard />
      </Col>
      <Col xl="12" lg="4" className="order-xxl-v box-col-6 xl-40">
        <LatestPhotos />
      </Col>
      <Col xl="12" className="order-xxl-vi box-col-6">
        <FriendsCard />
      </Col>
      <Col xl="12" lg="6" className="box-col-6 xl-50 order-xxl-ii">
        <Card>
          <Image
            className="img-fluid rounded-3 w-100"
            src={`${ImagePath}/social-app/timeline-4.png`}
            alt="timeline"
            width={100}
            height={100}
            unoptimized
          />
        </Card>
      </Col>
    </Row>
  );
};

export default RightBar;
