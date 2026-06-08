import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { HeartBeatAnimationTitle, HeartIcons } from "@/data/animations/FlashIcons";
import Link from "next/link";
import { Col } from "reactstrap";

const HeartBeatAnimation = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={HeartBeatAnimationTitle} bodyClass="heartbeat-wrapper main-animate">
        <div className="common-flex">
          {HeartIcons.map((icon) => (
            <Link href={Href} key={icon.id}>
              {icon.element}
            </Link>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default HeartBeatAnimation;
