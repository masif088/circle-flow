import { Button, Modal, ModalBody, ModalFooter, ModalHeader, ModalProps } from "reactstrap";

const CommonModal: React.FC<ModalProps> = ({ modalData, children }) => {
  return (
    <Modal
      className={modalData.class}
      isOpen={modalData.isOpen}
      toggle={modalData.toggler}
      scrollable={modalData.scrollable}
      centered={modalData.center}
      size={modalData.size}
      backdrop={modalData.backdrop}
      keyboard={modalData.keyboard}
    >
      {modalData.header && <ModalHeader toggle={modalData.toggler}>{modalData.title}</ModalHeader>}
      <ModalBody className={modalData.bodyClass}>{children}</ModalBody>
      {modalData.footer && (
        <ModalFooter>
          <Button color="secondary" onClick={modalData.toggler}>
            Close
          </Button>
          <Button color="primary" onClick={modalData.toggler}>
            {modalData.button ? modalData.button : "SaveChanges"}
          </Button>
        </ModalFooter>
      )}
    </Modal>
  );
};
export default CommonModal;
