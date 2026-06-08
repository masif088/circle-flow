import { useState } from "react";
import { Plus } from "react-feather";
import { Button, Col, Form, Input, Modal, ModalBody, ModalHeader, Row } from "reactstrap";

export default function CategoryModal() {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);

  return (
    <>
      <Button color="transparent" block className="button-primary btn-mail w-100" onClick={toggle}>
        <Plus className="me-2" />
        {"Add Category"}
      </Button>
      <Modal isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>{"Add Category"}</ModalHeader>
        <ModalBody>
          <Form className="form-bookmark">
            <Row className="g-3">
              <Col md={12}>
                <Input type="text" required placeholder="Enter category name" />
              </Col>
            </Row>
            <Button color="primary" className="me-2" onClick={toggle}>
              {"Save"}
            </Button>
            <Button color="light-primary" className="button-light-primary" onClick={toggle}>
              {"Cancel"}
            </Button>
          </Form>
        </ModalBody>
      </Modal>
    </>
  );
}
