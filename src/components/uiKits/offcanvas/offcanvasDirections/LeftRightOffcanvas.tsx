import { TopBottomOffcanvasType } from "@/types/uiKits";
import { Fragment, useState } from "react";
import { Button, Col, Form, FormGroup, Input, Label, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import { Direction } from "reactstrap/types/lib/Offcanvas";

const LeftRightOffcanvas: React.FC<TopBottomOffcanvasType> = ({
  title,
  direction,
  color,
  data,
  scrollable,
  backdrop,
}) => {
  const [show, setShow] = useState(false);
  const toggle = () => setShow(!show);
  return (
    <Fragment>
      <Button color={color} onClick={toggle}>
        {title}
      </Button>
      <Offcanvas
        className="offcanvasTop"
        toggle={toggle}
        isOpen={show}
        direction={direction as Direction}
        scrollable={scrollable}
        backdrop={backdrop}
      >
        <OffcanvasHeader toggle={toggle}>{title}</OffcanvasHeader>
        <OffcanvasBody className="custom-scrollbar">
          {data && (
            <Fragment>
              <h5>Web designer</h5>
              <p>
                For a site to be successful, a designer must be able to communicate their ideas, chat with a firm about
                what they want, and inquire about the target audience.
              </p>
            </Fragment>
          )}
          <Form>
            <Row className="g-3">
              <Col xs="12">
                <Label>Email</Label>
                <Input type="email" placeholder="name@example.com" required />
              </Col>
              <Col xs="12">
                <Label>Select Project</Label>
                <Input type="select" required>
                  <option disabled>Select your projects</option>
                  <option>Project1 </option>
                  <option>Project2 </option>
                  <option>Project3</option>
                </Input>
              </Col>
              <Col xs="12">
                <Label>Project Counts</Label>
                <Input type="select" required>
                  <option disabled>How many projects do you make?</option>
                  <option>One </option>
                  <option>Two </option>
                  <option>Three</option>
                </Input>
              </Col>
              <Col xs="12">
                <Label>External Notes</Label>
                <Input type="textarea" rows="4"></Input>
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
                <Button color="light" className="me-2" onClick={toggle}>
                  Cancel
                </Button>
                <Button color="primary">Submit</Button>
              </Col>
            </Row>
          </Form>
        </OffcanvasBody>
      </Offcanvas>
    </Fragment>
  );
};

export default LeftRightOffcanvas;
