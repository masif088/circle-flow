import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DataProgress } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";
import LargeProgressBars from "./LargeProgressBars";

const SmallProgressBars = () => {
  return (
    <Row>
      <Col xl="6">
        <CommonCardWrapper heading={CardHeaderData.SmallProgressBars} bodyClass="progress-showcase progress-b-space">
          <Row>
            <Col>
              {DataProgress &&
                DataProgress.map((item, index) => (
                  <div key={index} className="progress sm-progress-bar overflow-visible mt-4">
                    <Progress
                      color="primary"
                      animated
                      striped
                      bar
                      value={item.percent}
                      className="small-progressbar rounded-pill sm-progress-bar"
                    >
                      <span className="txt-primary progress-label">{item.label}</span>
                      <span className="animate-circle"></span>
                    </Progress>
                  </div>
                ))}
            </Col>
          </Row>
        </CommonCardWrapper>
      </Col>
      <LargeProgressBars />
    </Row>
  );
};
export default SmallProgressBars;
