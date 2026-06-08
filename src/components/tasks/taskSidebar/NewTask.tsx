import { AddTask, NewTask } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setAddModal } from "@/redux/reducers/TaskSlice";
import { Fragment } from "react";
import { CheckCircle } from "react-feather";
import { Button, Modal, ModalBody, ModalHeader } from "reactstrap";
import { NewTaskModalForm } from "./NewTaskModalForm";

const NewTaskClass = () => {
  const { addModal } = useAppSelector((state) => state.task);
  const dispatch = useAppDispatch();
  const addToggle = () => dispatch(setAddModal());

  return (
    <Fragment>
      <Button color="transparent" className="badge-light-primary btn-block btn-mail w-100" onClick={addToggle}>
        <CheckCircle className="me-2" />
        {NewTask}
      </Button>
      <Modal size="lg" className="modal-bookmark custom-input" isOpen={addModal} toggle={addToggle}>
        <ModalHeader toggle={addToggle}>{AddTask}</ModalHeader>
        <ModalBody>
          <NewTaskModalForm />
        </ModalBody>
      </Modal>
    </Fragment>
  );
};

export default NewTaskClass;
