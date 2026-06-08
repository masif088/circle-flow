import { AboveInformationCorrect, CardHolder, CardNumber, Cvv, Expiration, UploadDocumentation } from "@/constants";
import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const CreditCardForm = () => {
  return (
    <Form className="needs-validation" noValidate>
      <Row className="g-3">
        <Col md="12">
          <Label>{CardHolder}</Label>
          <Input type="text" required placeholder="Enter card holder name" />
        </Col>
        <Col xs="12">
          <Label>{CardNumber}</Label>
          <Input type="number" required placeholder="xxxx xxxx xxxx xxxx" />
        </Col>
        <Col securitym="6">
          <Label>
            {Expiration}
            {"(MM/YY)"}
          </Label>
          <Input type="number" required placeholder="xx/xx" />
        </Col>
        <Col sm="6">
          <Label>{Cvv}</Label>
          <Input type="text" required />
        </Col>
        <Col xs="12">
          <Label>{UploadDocumentation}</Label>
          <Input type="file" required />
        </Col>
        <Col xs="12">
          <FormGroup check>
            <Input id="invalidCheck-c" type="checkbox" required />
            <Label htmlFor="invalidCheck-c" check>
              {AboveInformationCorrect}
            </Label>
          </FormGroup>
        </Col>
      </Row>
    </Form>
  );
};
export default CreditCardForm;
