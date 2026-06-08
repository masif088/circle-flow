import { Cancel, CreateTags, Save, TagName } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setTagModal } from "@/redux/reducers/BookmarkSlice";
import { Button, Col, Form, FormGroup, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap";

const ModalTag = () => {
  const { tagModal } = useAppSelector((state) => state.bookmark);
  const dispatch = useAppDispatch();
  const tagToggle = () => dispatch(setTagModal());

  return (
    <Modal className="modal-bookmark" size="lg" isOpen={tagModal} toggle={tagToggle}>
      <ModalHeader toggle={tagToggle}>{CreateTags}</ModalHeader>
      <ModalBody className="custom-input">
        <Form className="form-bookmark needs-validation">
          <Row className="g-2">
            <Col md="12" className="mt-0">
              <FormGroup>
                <Label check>{TagName}</Label>
                <Input type="text" placeholder="Enter tag name" />
              </FormGroup>
            </Col>
          </Row>
          <Button color="primary" className="me-2 mt-0" onClick={tagToggle}>
            {Save}
          </Button>
          <Button color="secondary" className="mt-0" onClick={tagToggle}>
            {Cancel}
          </Button>
        </Form>
      </ModalBody>
    </Modal>
  );
};
export default ModalTag;
