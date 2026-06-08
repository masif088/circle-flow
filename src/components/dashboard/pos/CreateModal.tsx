import React, { useState } from "react";
import { Modal, ModalHeader, ModalBody, Button, FormGroup, Label, Input, Col, Row } from "reactstrap";

const CreateModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);

  return (
    <>
      <Button color="light-primary" className="f-w-500" onClick={toggle}>
        Create +
      </Button>

      <Modal isOpen={modal} centered size="lg">
        <ModalHeader toggle={toggle}>Create Customer</ModalHeader>
        <ModalBody className="p-0">
          <div className="text-start dark-sign-up">
            <div className="modal-body">
              <Row className="g-3 needs-validation">
                <Col md="6">
                  <FormGroup>
                    <Label for="validationCustom-8">
                      First Name<span className="txt-danger">*</span>
                    </Label>
                    <Input id="validationCustom-8" type="text" placeholder="Enter your first-name" required />
                  </FormGroup>
                </Col>
                <Col md="6">
                  <FormGroup>
                    <Label for="validationCustom09">
                      Last Name<span className="txt-danger">*</span>
                    </Label>
                    <Input id="validationCustom09" type="text" placeholder="Enter your last-name" required />
                  </FormGroup>
                </Col>
                <Col md="6">
                  <FormGroup>
                    <Label for="validationCustom08">
                      Mobile Number<span className="txt-danger">*</span>
                    </Label>
                    <Input id="validationCustom08" type="number" placeholder="Mobile number" required />
                  </FormGroup>
                </Col>
                <Col md="6">
                  <FormGroup>
                    <Label for="exampleFormControlInput8">
                      Email<span className="txt-danger">*</span>
                    </Label>
                    <Input id="exampleFormControlInput8" type="email" placeholder="customername@gmail.com" required />
                  </FormGroup>
                </Col>
                <Col md="12" className="d-flex justify-content-end">
                  <Button color="primary" type="submit" onClick={toggle}>
                    Create +
                  </Button>
                </Col>
              </Row>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default CreateModal;
