import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const FinancialInfo = () => {
  return (
    <Form noValidate>
      <Row className="g-3">
        <Col sm="6">
          <FormGroup>
            <Label for="bankName">Bank Name</Label>
            <Input type="text" id="bankName" placeholder="Enter your bank name" />
          </FormGroup>
        </Col>

        <Col sm="6">
          <FormGroup>
            <Label for="cardNumber">Card Number</Label>
            <Input type="number" id="cardNumber" placeholder="xxxx xxxx xxxx xxxx" />
          </FormGroup>
        </Col>

        <Col xl="4">
          <FormGroup>
            <Label for="expirationDates01">Expiration (MM/YY)</Label>
            <Input type="text" id="expirationDates01" placeholder="xx/xx" />
          </FormGroup>
        </Col>

        <Col xl="4" sm="6">
          <FormGroup>
            <Label for="cvvNumber">CVV Number</Label>
            <Input type="number" id="cvvNumber" />
          </FormGroup>
        </Col>

        <Col xl="4" sm="6">
          <FormGroup>
            <Label for="shiftCode">Shift Code</Label>
            <Input type="text" id="shiftCode" />
          </FormGroup>
        </Col>
      </Row>
    </Form>
  );
};

export default FinancialInfo;
