import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ProgressBars } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";
import StripedProgressBars from "./StripedProgressBars";
import MultipleBars from "./MultipleBars";
import CustomProgressBars from "./CustomProgressBars";
import SmallProgressBars from "./SmallProgressBars";

const InitialProgressBars = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.InitialProgressBars} bodyClass="progress-showcase">
        <Row>
          <Col>
            {ProgressBars.map((bar, index) => (
              <Progress key={index} color={bar.className} value={bar.percent}>
                {bar.percent && bar.percent + "%"}
              </Progress>
            ))}
          </Col>
        </Row>
      </CommonCardWrapper>
      <StripedProgressBars />
      <MultipleBars />
      <CustomProgressBars />
      <SmallProgressBars />
    </Col>
  );
};
export default InitialProgressBars;
