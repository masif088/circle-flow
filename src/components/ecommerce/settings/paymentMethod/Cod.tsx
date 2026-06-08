import React from "react";
import { Row, Col, Label, Form, FormGroup, Input } from "reactstrap";

const Cod = () => {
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
    </Form>
  );
};

export default Cod;
