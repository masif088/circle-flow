import CommonCardHeader from "@/components/shared/CommonCardHeader";
import {
  FlatInputStyles,
  PleaseDoComments,
  SelectYourFavoriteRomanNumber,
  SelectYourMultiplePaintings,
} from "@/constants";
import { FlatInputStyleSubtitle, MultiplePaintingFlatData, RomanFlatInputData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import CommonSelectInput from "./common/CommonSelectInput";

const FlatInputStyle = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={FlatInputStyles} span={FlatInputStyleSubtitle} />
        <Form className="theme-form dark-inputs">
          <CardBody>
            <CommonSelectInput
              label={SelectYourFavoriteRomanNumber}
              inputClass="btn-square"
              span={RomanFlatInputData}
            />
            <CommonSelectInput
              label={SelectYourMultiplePaintings}
              inputClass="btn-square"
              span={MultiplePaintingFlatData}
              multiple
            />
            <Row>
              <Col>
                <FormGroup>
                  <Label check>{PleaseDoComments}</Label>
                  <Input type="textarea" className="btn-square" rows={3}></Input>
                </FormGroup>
              </Col>
            </Row>
          </CardBody>
        </Form>
      </Card>
    </Col>
  );
};

export default FlatInputStyle;
