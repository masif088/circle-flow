import { Col, Row } from "reactstrap";
import AnimatedRibbonsCard from "./AnimatedRibbonsCard";
import RibbonsCard from "./RibbonsCard";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Ribbons";

const AnimatedRibbons = () => {
  return (
    <Row>
      <Col sm="12" xl="12">
        <CommonCardWrapper heading={CardHeaderData.AnimatedRibbons}>
          <Row className="g-3">
            <AnimatedRibbonsCard />
            <RibbonsCard />
          </Row>
        </CommonCardWrapper>
      </Col>
    </Row>
  );
};

export default AnimatedRibbons;
