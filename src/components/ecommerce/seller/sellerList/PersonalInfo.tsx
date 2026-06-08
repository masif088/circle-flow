import React from "react";
import { Col, Form, Input, Label, Row } from "reactstrap";

const PersonalInfo = () => {
  return (
    <Form className="stepper-one needs-validation custom-input" noValidate>
      <Row className="g-3">
        <Col sm="6">
          <Label htmlFor="sellerFirstName">Full Name</Label>
          <Input id="sellerFirstName" type="text" placeholder="Enter your full name" />
        </Col>
        <Col sm="6">
          <Label className="col-sm-12" htmlFor="sellerNumber">
            Phone
          </Label>
          <Input id="sellerNumber" type="number" placeholder="Enter your phone number" />
        </Col>
        <Col sm="4">
          <Label className="col-sm-12">City</Label>
          <Input type="select">
            <option value="1">Ahmedabad</option>
            <option value="2">Goa</option>
            <option value="3">Guwahati</option>
            <option value="4">Hansi</option>
            <option value="5">Bodhgaya</option>
            <option value="6">Durgapur</option>
          </Input>
        </Col>
        <Col sm="4">
          <Label>State</Label>
          <Input type="select">
            <option value="1">Gujarat</option>
            <option value="2">Goa </option>
            <option value="3">Assam</option>
            <option value="4">Haryana</option>
            <option value="5">Bihar</option>
            <option value="6">West Bengal</option>
          </Input>
        </Col>
        <Col sm="4">
          <Label className="col-sm-12">Country</Label>
          <Input type="select">
            <option value="1">France</option>
            <option value="2">Haiti</option>
            <option value="3">India</option>
            <option value="4">Laos</option>
            <option value="5">Libya</option>
            <option value="6">Syria</option>
            <option value="7">China</option>
            <option value="8">Nepal</option>
            <option value="9">Australia</option>
          </Input>
        </Col>
        <Col sm="6">
          <Label className="col-sm-12" htmlFor="sellerMail">
            Email
          </Label>
          <Input id="sellerMail" type="email" placeholder="Enter your email" />
        </Col>
        <Col sm="6">
          <Label htmlFor="postalCode">Postal Code</Label>
          <Input id="postalCode" type="text" placeholder="Enter your postal code" />
        </Col>
      </Row>
    </Form>
  );
};

export default PersonalInfo;
