import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, MultiProgressBarRows } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";
import ProgressNumberSteps from "./ProgressNumberSteps";

const MultipleBars = () => {
  return (
    <Row>
      <Col xl="6">
        <CommonCardWrapper heading={CardHeaderData.MultipleBars} bodyClass="progress-showcase">
          <Row>
            <Col>
              {MultiProgressBarRows.map((row, rowIndex) => (
                <Progress key={rowIndex} multi>
                  {row.segments.map((segment, segmentIndex) => (
                    <Progress key={segmentIndex} value={segment.percent} color={segment.className} bar />
                  ))}
                </Progress>
              ))}
            </Col>
          </Row>
        </CommonCardWrapper>
      </Col>
      <ProgressNumberSteps />
    </Row>
  );
};
export default MultipleBars;
