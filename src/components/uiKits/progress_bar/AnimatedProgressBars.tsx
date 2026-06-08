import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ProgressBars } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";

const AnimatedProgressBars = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.AnimatedProgressBars} bodyClass="progress-showcase">
        <Row>
          <Col>
            {ProgressBars.map((bar, index) => (
              <Progress key={index} value={bar.percent} color={bar.className} striped animated />
            ))}
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default AnimatedProgressBars;
