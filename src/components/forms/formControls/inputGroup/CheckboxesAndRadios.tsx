import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CheckboxesAndRadio } from "@/constants";
import { CheckAndRadioData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Input, InputGroup, InputGroupText } from "reactstrap";

const CheckboxesAndRadios = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={CheckboxesAndRadio} span={CheckAndRadioData} />
        <CardBody className="checkbox-checked card-wrapper input-group-wrapper">
          <InputGroup>
            <InputGroupText>
              <Input className="mt-0" type="checkbox" />
            </InputGroupText>
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <InputGroupText>
              <Input className="mt-0" type="radio" defaultChecked />
            </InputGroupText>
            <Input type="text" />
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CheckboxesAndRadios;
