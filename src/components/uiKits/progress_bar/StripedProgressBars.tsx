import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ProgressBarsStriped } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";
import AnimatedProgressBars from "./AnimatedProgressBars";

const StripedProgressBars = () => {
  return (
    <Row>
      <Col xl="6">
        <CommonCardWrapper heading={CardHeaderData.StripedProgressBars} bodyClass="progress-showcase">
          <Row>
            <Col>
              {ProgressBarsStriped.map((bar, index) => (
                <Progress key={index} value={bar.percent} color={bar.className} striped />
              ))}
            </Col>
          </Row>
        </CommonCardWrapper>
      </Col>
      <AnimatedProgressBars />
    </Row>
  );
};
export default StripedProgressBars;
