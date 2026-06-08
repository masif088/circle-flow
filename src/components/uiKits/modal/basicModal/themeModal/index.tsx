import { Fragment, useState } from "react";
import { Button, Modal, ModalHeader } from "reactstrap";
import ThemeModalForm from "./ThemeModalForm";

const ThemeModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);

  return (
    <Fragment>
      <Button color="primary" onClick={toggle}>
        Open modal for Cuba
      </Button>
      <Modal isOpen={modal} toggle={toggle}>
        <div className="modal-toggle-wrapper social-profile text-start dark-sign-up">
          <ModalHeader className="justify-content-center border-0">Cuba SIGN-UP</ModalHeader>
          <ThemeModalForm />
        </div>
      </Modal>
    </Fragment>
  );
};
export default ThemeModal;
