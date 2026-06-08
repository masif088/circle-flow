import FinishForm from "@/components/forms/formLayout/common/FinishForm";
import { Back } from "@/constants";
import { StepperData } from "@/data/ecommerce/Seller";
import { useState } from "react";
import { toast } from "react-toastify";
import { Button, Modal, ModalBody, ModalHeader } from "reactstrap";
import CompanyContact from "./CompanyContact";
import CompanyOverview from "./CompanyOverview";
import FinancialInfo from "./FinancialInfo";
import PersonalInfo from "./PersonalInfo";

const AddSellerModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const [step, setStep] = useState(1);
  const [showFinish, setShowFinish] = useState(false);
  const [finishClicked, setFinishClicked] = useState(false);

  const handleNextButton = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      setStep(5);
      setShowFinish(true);
    } else if (step === 5) {
      setStep(6);
    }
  };

  const handleBackButton = () => {
    setShowFinish(false);
    setStep((prev) => prev - 1);
    setFinishClicked(false);
  };

  const handleFinishButton = () => {
    setFinishClicked(true);
    return toast.success("Successfully Completed");
  };

  return (
    <>
      <Button color="primary" onClick={toggle}>
        <i className="me-2 fa fa-plus"></i>Add Seller
      </Button>
      <Modal isOpen={modal} toggle={toggle} centered size="xl">
        <ModalHeader toggle={toggle}>Add Seller</ModalHeader>
        <ModalBody className="basic-wizard important-validation">
          <div className="stepper-horizontal custom-scrollbar" id="stepper1">
            {StepperData.map((data) => (
              <div
                key={data.id}
                className={`${data.className} ${
                  step > data.stepNumber || finishClicked === true ? "done active " : ""
                }`}
              >
                <div className="step-circle">
                  <span>{data.stepNumber}</span>
                </div>
                <div className="step-title">{data.title}</div>
                <div className="step-bar-left"></div>
                <div className="step-bar-right"></div>
              </div>
            ))}
          </div>
          <div id="msform">
            {step === 1 && <PersonalInfo />}
            {step === 2 && <CompanyContact />}
            {step === 3 && <CompanyOverview />}
            {step === 4 && <FinancialInfo />}
            {step === 5 && <FinishForm path="gif/dashboard-8/successful.gif" />}
          </div>
          <div className="wizard-footer d-flex gap-2 justify-content-end mt-3">
            {step > 1 && (
              <Button color="button-light-primary" className="button-light-primary" onClick={handleBackButton}>
                {Back}
              </Button>
            )}
            <Button
              disabled={finishClicked}
              color="primary"
              onClick={showFinish ? handleFinishButton : handleNextButton}
            >
              {showFinish ? "Finish" : "Next"}
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default AddSellerModal;
