import FinishForm from "@/components/forms/formLayout/common/FinishForm";
import { Back } from "@/constants";
import { StepperData } from "@/data/ecommerce/Checkout";
import { useState } from "react";
import { toast } from "react-toastify";
import { Button, Card, CardBody, Col } from "reactstrap";
import BillingForm from "./BillingForm";
import PaymentForm from "./paymentForm";
import ShippingFormContent from "./shippingFormContent";

const ShippingForm = () => {
  const [step, setStep] = useState(1);
  const [showFinish, setShowFinish] = useState(false);
  const [finishClicked, setFinishClicked] = useState(false);

  const handleNextButton = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
      setShowFinish(true);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handleBackButton = () => {
    setShowFinish(false);
    setStep((prev) => prev - 1);
    setFinishClicked(false);
  };

  const handleFinishButton = () => {
    setFinishClicked(true);
    setStep((prev) => prev + 1);
    return toast.success("Successfully Completed");
  };

  return (
    <Col xl="8">
      <Card className="checkout-cart">
        <CardBody className="basic-wizard important-validation">
          <div className="stepper-horizontal custom-scrollbar">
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
          <div className="shipping-content">
            {step === 1 && <BillingForm />}
            {step === 2 && <ShippingFormContent />}
            {step === 3 && <PaymentForm />}
            {step === 4 && <FinishForm icon svg />}
            <div className="wizard-footer d-flex gap-2 justify-content-end mt-3">
              {step > 1 && (
                <Button
                  color="button-light-primary"
                  disabled={finishClicked}
                  className="button-light-primary"
                  onClick={handleBackButton}
                >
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
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ShippingForm;
