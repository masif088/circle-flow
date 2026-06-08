import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { InlineInputType } from "@/constants";
import { InlineInputData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Row } from "reactstrap";
import { InlineCheckboxes } from "./InlineCheckboxes";
import { InlineRadios } from "./InlineRadios";
import { InlineSwitch } from "./InlineSwitch";

const InlineInputTypes = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={InlineInputType} span={InlineInputData} />
        <CardBody>
          <Row className="g-3">
            <InlineCheckboxes />
            <InlineRadios />
            <InlineSwitch />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default InlineInputTypes;
