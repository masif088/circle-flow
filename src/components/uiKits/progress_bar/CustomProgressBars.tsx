import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ProgressSteps } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";

const CustomProgressBars = () => {
  return (
    <CommonCardWrapper heading={CardHeaderData.CustomProgressBars} bodyClass="progress-showcase">
      <Row>
        <Col>
          {ProgressSteps.map((step, index) => (
            <div key={index} className="mb-4">
              <h6 className="mb-2">{step.label}</h6>
              <Progress animated striped value={step.percent} color={step.bgClass ?? ""}>
                {step.percent > 0 ? `${step.percent}%` : ""}
              </Progress>
            </div>
          ))}
        </Col>
      </Row>
    </CommonCardWrapper>
  );
};
export default CustomProgressBars;
