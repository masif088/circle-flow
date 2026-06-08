import { Card, CardBody, Col, Row } from "reactstrap";
import { BorderedCheckboxes } from "./BorderedCheckboxes";
import { IconCheckboxes } from "./IconCheckboxes";
import { FilledCheckboxes } from "./FilledCheckboxes";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CustomCheckboxs } from "@/constants";
import { CustomCheckboxData } from "@/data/forms/FormControls";

const CustomCheckbox = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={CustomCheckboxs} span={CustomCheckboxData} />
        <CardBody>
          <Row className="g-3">
            <BorderedCheckboxes />
            <IconCheckboxes />
            <FilledCheckboxes />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomCheckbox;
