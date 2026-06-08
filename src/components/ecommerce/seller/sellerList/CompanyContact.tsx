import { Col, Form, Input, Label, Row } from "reactstrap";

const CompanyContact = () => {
  return (
    <Form className="stepper-two needs-validation custom-input" noValidate>
      <Row className="g-3">
        <Col sm="6">
          <Label htmlFor="formFileDocument">Business Logo</Label>
          <Input id="formFileDocument" type="file" />
        </Col>
        <Col sm="6">
          <Label htmlFor="companyName">Business Name</Label>
          <Input id="companyName" type="text" placeholder="Enter your business name here" />
        </Col>
        <Col xs="12">
          <Label>Business Address</Label>
          <Input type="textarea" placeholder="Enter your business address" rows={3} />
        </Col>
        <Col lg="4" sm="6">
          <Label htmlFor="phoneNumber">Phone Number</Label>
          <Input id="phoneNumber" type="number" placeholder="Enter your phone number" />
        </Col>
        <Col lg="4" sm="6">
          <Label htmlFor="validationServer05">Postal Code</Label>
          <Input id="validationServer05" type="text" placeholder="Enter your postal code" />
        </Col>
        <Col lg="4">
          <Label htmlFor="companyEmail">Business Email</Label>
          <Input id="companyEmail" type="email" placeholder="Enter your business email" />
        </Col>
        <Col sm="6">
          <Label htmlFor="contactPersonName">Contact Person Name</Label>
          <Input id="contactPersonName" type="text" placeholder="Enter your contact person name" />
        </Col>
        <Col sm="6">
          <Label htmlFor="contactPersonPhone">Contact Person Phone</Label>
          <Input id="contactPersonPhone" type="number" placeholder="Enter your contact person phone" />
        </Col>
      </Row>
    </Form>
  );
};

export default CompanyContact;
