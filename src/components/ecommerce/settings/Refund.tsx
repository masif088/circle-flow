import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const Refund = () => {
  return (
    <Form>
      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Status</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Refundable Days</Label>
        <Col md={9}>
          <Input type="number" placeholder="Enter refundable days" />
          <div className="helper-text">
            <p className="fst-italic c-o-light">
              *Define the period within which users can initiate refund requests for delivered items If left blank, this
              functionality will be disabled.
            </p>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default Refund;
