import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AnimatedButton } from "@/constants";
import { AnimatedButtonData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Row } from "reactstrap";
import { AnimatedCheckbox } from "./AnimatedCheckbox";
import { AnimatedRadio } from "./AnimatedRadio";

const AnimatedButtons = () => {
  return (
    <Col xl="6">
      <Card className="animate-btn">
        <CommonCardHeader title={AnimatedButton} span={AnimatedButtonData} />
        <CardBody>
          <Row className="g-3">
            <AnimatedRadio />
            <AnimatedCheckbox />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AnimatedButtons;
