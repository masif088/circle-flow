import { TopBottomOffcanvasType } from "@/types/uiKits";
import { Fragment, useState } from "react";
import {
  Button,
  Col,
  Form,
  FormGroup,
  Input,
  InputGroup,
  InputGroupText,
  Label,
  Offcanvas,
  OffcanvasBody,
  OffcanvasHeader,
  Row,
} from "reactstrap";
import { Direction } from "reactstrap/types/lib/Offcanvas";

const TopBottomOffcanvas: React.FC<TopBottomOffcanvasType> = ({ title, direction, color }) => {
  const [show, setShow] = useState(false);
  const toggle = () => setShow(!show);
  return (
    <Fragment>
      <Button color={color} onClick={toggle}>
        {title}
      </Button>
      <Offcanvas className="offcanvasTop" toggle={toggle} isOpen={show} direction={direction as Direction}>
        <OffcanvasHeader toggle={toggle}>Offcanvas Top</OffcanvasHeader>
        <OffcanvasBody className="custom-scrollbar">
          <Form>
            <Row className="g-3">
              <Col md="4">
                <Label>First name</Label>
                <Input type="text" required />
              </Col>
              <Col md="4">
                <Label>Last name</Label>
                <Input type="text" required />
              </Col>
              <Col md="4">
                <Label>Username</Label>
                <InputGroup>
                  <InputGroupText>@</InputGroupText>
                  <Input type="text" required />
                </InputGroup>
              </Col>
              <Col md="6">
                <Label>City</Label>
                <Input type="text" required />
              </Col>
              <Col md="3">
                <Label>Country</Label>
                <Input type="select" required>
                  <option disabled>Choose...</option>
                  <option>US </option>
                  <option>UK </option>
                  <option>Africa</option>
                </Input>
              </Col>
              <Col md="3">
                <Label>Zip</Label>
                <Input type="text" required />
              </Col>
              <Col xs="12">
                <FormGroup check>
                  <Label check>
                    <Input type="checkbox" required />
                    Agree to terms and conditions
                  </Label>
                </FormGroup>
              </Col>
              <Col xs="12">
                <Button color="primary">Submit</Button>
              </Col>
            </Row>
          </Form>
        </OffcanvasBody>
      </Offcanvas>
    </Fragment>
  );
};

export default TopBottomOffcanvas;
