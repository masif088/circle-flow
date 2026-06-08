import { Card, CardBody, Col, Row } from "reactstrap";
import { BorderedRadio } from "./BorderedRadio";
import { IconsRadio } from "./IconsRadio";
import { FilledRadio } from "./FilledRadio";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CustomRadioData } from "@/data/forms/FormControls";
import { CustomRadios } from "@/constants";

const CustomRadio = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={CustomRadios} span={CustomRadioData} />
        <CardBody>
          <Row className="g-3">
            <BorderedRadio />
            <IconsRadio />
            <FilledRadio />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomRadio;
