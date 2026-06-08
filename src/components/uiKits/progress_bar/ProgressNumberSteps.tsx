import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, PositionedButtons } from "@/data/uiKits/ProgressBar";
import { Button, Col, Progress } from "reactstrap";

const ProgressNumberSteps = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.ProgressNumberSteps} bodyClass="progress-showcase">
        <div className="position-relative m-3 progress-number">
          <Progress className="progress-wrapper">
            <Progress value={50}></Progress>
            {PositionedButtons.map((btn, index) => (
              <Button key={index} className={btn.className} color={btn.color} size="sm">
                {btn.text}
              </Button>
            ))}
          </Progress>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ProgressNumberSteps;
