import { StaticModalProp } from "@/types/uiKits";
import React from "react";
import { Button, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const StaticModalForm: React.FC<StaticModalProp> = ({ toggle }) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="g-3">
        <Col md="12">
          <Label htmlFor="inputEmail">Email</Label>
          <Input id="inputEmail" type="email" placeholder="Enter Your Email" />
        </Col>
        <Col md="12">
          <Label htmlFor="inputPassword">Password</Label>
          <Input id="inputPassword" type="password" placeholder="Enter Your Password" />
        </Col>
        <Col xs="12">
          <FormGroup check>
            <Input className="checkbox-primary" id="gridCheck" type="checkbox" />
            <Label check htmlFor="gridCheck">
              Check Me Out
            </Label>
          </FormGroup>
        </Col>
        <Col xs="12">
          <Button color="primary" onClick={toggle}>
            Sign In
          </Button>
        </Col>
      </Row>
    </Form>
  );
};
export default StaticModalForm;
