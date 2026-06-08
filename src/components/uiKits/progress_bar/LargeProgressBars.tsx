import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, LargeProgressData } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";

const LargeProgressBars = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.LargeProgressBars} bodyClass="progress-showcase">
        <Row>
          <Col>
            {LargeProgressData &&
              LargeProgressData.map((item, index) => (
                <div key={index} className="progress lg-progress-bar">
                  <Progress color={item.bgClass} bar value={item.percent}>
                    {item.percent}%
                  </Progress>
                </div>
              ))}
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default LargeProgressBars;
