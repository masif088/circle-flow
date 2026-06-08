import { Cancel, Next } from "@/constants";
import { ModalOneData } from "@/data/forms/FormLayout";
import { FirstModalProps } from "@/types/forms";
import { ChangeEvent, Fragment, useState } from "react";
import { toast } from "react-toastify";
import { Button, Input, Label, Modal, ModalBody, ModalHeader } from "reactstrap";
import SecondModal from "./SecondModal";

const FirstModal: React.FC<FirstModalProps> = ({ toggle, modalOne }) => {
  const [selectAuthenticator, setSelectAuthenticator] = useState("");
  const [modal2, setModal2] = useState(false);
  const toggle2 = () => setModal2(!modal2);
  const getValue = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelectAuthenticator(value);
  };

  const handleNextButton = () => {
    if (selectAuthenticator !== "") {
      toggle2();
      toggle();
    } else return toast.error("please fill all field after press next button");
  };

  return (
    <Fragment>
      <Modal centered isOpen={modalOne} toggle={toggle}>
        <ModalHeader toggle={toggle}>{"Two-factor Authentication"}</ModalHeader>
        <ModalBody>
          <div className="modal-toggle-wrapper">
            <p>
              {
                "To log into your account, you'll also need to enter your username, password, and a code that was sent to you through SMS or an app."
              }
            </p>
            <div className="authentication-options">
              <div className="radio radio-primary ps-0 form-check">
                <ul className="radio-wrapper">
                  {ModalOneData.map((data, index) => (
                    <li key={index}>
                      <Input
                        onChange={getValue}
                        id={data.title}
                        type="radio"
                        name="selectAuthenticatorMethodName"
                        checked={selectAuthenticator === data.title}
                        value={data.title}
                      />
                      <Label className="mb-0" htmlFor={data.title} check>
                        <i className={`fa ${data.icon}`} />
                        <span className="d-flex flex-column">
                          <span>{data.title}</span>
                          <span>{data.description}</span>
                        </span>
                      </Label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Button color="dark" className="rounded-pill w-100 mt-3" onClick={handleNextButton}>
              {Next}
            </Button>
            <Button color="transparent" className="rounded-pill w-100 pb-0 dark-toggle-btn" onClick={toggle}>
              {Cancel}
            </Button>
          </div>
        </ModalBody>
      </Modal>
      <SecondModal modal2={modal2} toggle2={toggle2} />
    </Fragment>
  );
};

export default FirstModal;
