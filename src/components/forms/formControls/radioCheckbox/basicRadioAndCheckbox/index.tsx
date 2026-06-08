import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BasicRadioAndCheckboxs } from "@/constants";
import { BasicRadioCheckboxData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Row } from "reactstrap";
import { SimpleCheckboxes } from "./SimpleCheckboxes";
import { SimpleRadio } from "./SimpleRadio";
const BasicRadioAndCheckbox = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={BasicRadioAndCheckboxs} span={BasicRadioCheckboxData} />
        <CardBody className="mb-4">
          <Row className="g-3">
            <SimpleCheckboxes />
            <SimpleRadio />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default BasicRadioAndCheckbox;
