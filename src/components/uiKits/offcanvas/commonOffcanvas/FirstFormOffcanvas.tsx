import { Button, Col, Form, FormGroup, Input, InputGroup, InputGroupText, Label, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import { OffcanvasDirectionsProps } from "@/types/uiKits";

const FirstFormOffcanvas: React.FC<OffcanvasDirectionsProps> = ({ heading, directionType, open, toggle }) => {
  return (
    <Offcanvas isOpen={open} toggle={toggle} direction={directionType}>
      <OffcanvasHeader toggle={toggle} className="pb-0">
        {heading}
      </OffcanvasHeader>
      <OffcanvasBody className="custom-input custom-scrollbar">
        <Row>
          <Form className="g-3">
            <Col md="4">
              <Label htmlFor="validationDefault03">First name</Label>
              <Input id="validationDefault03" placeholder="Mark" required />
            </Col>
            <Col md="4">
              <Label htmlFor="validationDefault02">Last name</Label>
              <Input id="validationDefault02" placeholder="Otto" required />
            </Col>
            <Col md="4">
              <Label htmlFor="validationDefaultUsername1">Username</Label>
              <InputGroup>
                <InputGroupText>@</InputGroupText>
                <Input id="validationDefaultUsername1" required />
              </InputGroup>
            </Col>
            <Col md="6">
              <Label htmlFor="validationDefaultCity">City</Label>
              <Input id="validationDefaultCity" required />
            </Col>
            <Col md="3">
              <Label htmlFor="validationCountry">Country</Label>
              <select className="form-select" id="validationCountry" required>
                <option selected disabled>
                  Choose...
                </option>
                <option>US </option>
                <option>UK </option>
                <option>Africa</option>
              </select>
            </Col>
            <Col md="3">
              <Label htmlFor="validationZip">Zip</Label>
              <Input id="validationZip" required />
            </Col>
            <Col xs="12">
              <FormGroup check className="checkbox-checked">
                <Input id="termsCondition4" type="checkbox" value="" required />
                <Label check htmlFor="termsCondition4">
                  Agree to terms and conditions
                </Label>
              </FormGroup>
            </Col>
            <Col xs="12">
              <Button color="primary" type="submit">
                Submit
              </Button>
            </Col>
          </Form>
        </Row>
      </OffcanvasBody>
    </Offcanvas>
  );
};
export default FirstFormOffcanvas;
