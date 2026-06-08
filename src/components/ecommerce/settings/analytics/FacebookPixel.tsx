import React from "react";
import { Row, Col, Input, Label, FormGroup, Form } from "reactstrap";

const FacebookPixel = () => {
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
        <Label md={3}>Pixel Id</Label>
        <Col md={9}>
          <Input type="number" defaultValue="5899947538419005" placeholder="Enter pixel id" />
        </Col>
      </Row>
    </Form>
  );
};

export default FacebookPixel;
