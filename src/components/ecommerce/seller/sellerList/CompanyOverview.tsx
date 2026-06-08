import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const CompanyOverview = () => {
  return (
    <Form noValidate>
      <Row className="g-3">
        <Col xs="12">
          <FormGroup>
            <Label for="businessDetails">Business Details</Label>
            <Input type="textarea" id="businessDetails" placeholder="Enter your business details" rows={3} />
          </FormGroup>
        </Col>

        <Col sm="6">
          <FormGroup>
            <Label for="establishmentDate">Establishment Date</Label>
            <Input type="date" id="establishmentDate" />
          </FormGroup>
        </Col>

        <Col sm="6">
          <FormGroup>
            <Label for="serviceArea">Business Type</Label>
            <Input type="text" id="serviceArea" placeholder="Enter your business type" />
          </FormGroup>
        </Col>

        <Col lg="2" sm="3">
          <Label>Insured?</Label>
          <div className="common-flex">
            <FormGroup check>
              <Input type="radio" name="insured" id="insuredYes" />
              <Label for="insuredYes" check>
                Yes
              </Label>
            </FormGroup>
            <FormGroup check>
              <Input type="radio" name="insured" id="insuredNo" />
              <Label for="insuredNo" check>
                No
              </Label>
            </FormGroup>
          </div>
        </Col>

        <Col lg="2" sm="3">
          <Label>Licensed?</Label>
          <div className="common-flex">
            <FormGroup check>
              <Input type="radio" name="Licensed" id="LicensedYes" />
              <Label for="LicensedYes" check>
                Yes
              </Label>
            </FormGroup>
            <FormGroup check>
              <Input type="radio" name="Licensed" id="LicensedNo" />
              <Label for="LicensedNo" check>
                No
              </Label>
            </FormGroup>
          </div>
        </Col>

        <Col xs="12">
          <FormGroup>
            <Label for="additionalInfo">Additional Info</Label>
            <Input type="textarea" id="additionalInfo" placeholder="You can write anything..." rows={3} />
          </FormGroup>
        </Col>
      </Row>
    </Form>
  );
};

export default CompanyOverview;
