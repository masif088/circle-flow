import { AddAddress, Address, Close, ContactNumber, Name, Save } from "@/constants";
import { NewAddressProps } from "@/types/forms";
import { Button, Col, Form, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap";

const NewAddressModal: React.FC<NewAddressProps> = ({ toggle, showModal }) => {
  return (
    <Modal isOpen={showModal} toggle={toggle} centered size="lg" modalClassName="checkout-modal">
      <ModalHeader toggle={toggle}>{AddAddress}</ModalHeader>
      <ModalBody>
        <Form className="needs-validation" noValidate>
          <Row className="g-3">
            <Col xs="12">
              <Label>{Name}</Label>
              <Input type="text" placeholder="Enter your name" required />
            </Col>
            <Col xs="12">
              <Label>{Address}</Label>
              <Input type="textarea" rows={3} placeholder="Enter your address..." />
            </Col>
            <Col sm="6">
              <Label for="validationCustomCountry1">Country</Label>
              <Input type="select" id="validationCustomCountry1" required>
                <option value="1">India</option>
                <option value="2">United States</option>
                <option value="3">Australia</option>
                <option value="4">Canada</option>
                <option value="5">Bavaria</option>
              </Input>
            </Col>
            <Col sm="6">
              <Label for="validationCustomState2">State</Label>
              <Input type="select" id="validationCustomState2" required>
                <option value="11">Andhra Pradesh</option>
                <option value="12">California</option>
                <option value="13">Queensland</option>
                <option value="14">Ontario</option>
                <option value="15">Germany</option>
              </Input>
            </Col>
            <Col sm="6">
              <Label for="validationCity">City</Label>
              <Input id="validationCity" placeholder="Enter city" required />
            </Col>
            <Col sm="6">
              <Label for="validationPostalCode">Postal Code</Label>
              <Input id="validationPostalCode" placeholder="Enter postal code" required />
            </Col>
            <Col xs="12">
              <Label>{ContactNumber}</Label>
              <Input type="number" placeholder={"123456789"} />
            </Col>
          </Row>
        </Form>
      </ModalBody>
      <ModalFooter>
        <Button color="button-light-primary" className="button-light-primary m-0" onClick={toggle}>
          {Close}
        </Button>
        <Button color="primary" onClick={toggle} className="m-0">
          {Save}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default NewAddressModal;
