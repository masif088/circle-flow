import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const Paypal = () => {
  return (
    <Form>
      <Row className="mb-3">
        <Col md={3} xs="auto">
          <Label className="mb-0">Status</Label>
        </Col>
        <Col md={9} xs="auto">
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3} xs="auto">
          <Label className="mb-0">Sandbox Mode</Label>
        </Col>
        <Col md={9} xs="auto">
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Client ID</Label>
        <Col md={9}>
          <Input type="text" placeholder="Enter client Id" />
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Secret</Label>
        <Col md={9}>
          <Input type="text" placeholder="Enter secret" />
        </Col>
      </Row>
    </Form>
  );
};

export default Paypal;
