import { EnterDetails, Finish, Next, Previous, SignUpAccount } from "@/constants";
import { ChangeEvent, useState } from "react";
import { toast } from "react-toastify";
import { Button, Col, Form } from "reactstrap";
import AddressForm from "./AddressForm";
import MassageForm from "./MessageForm";
import PersonalForm from "./PersonalForm";
import RegisterWizardList from "./RegisterWizardList";
import VerifyForm from "./VerifyForm";

const RegisterWizard = () => {
  const [level, setLevel] = useState(1);
  const [formValue, setFormValue] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    birthDate: "",
    country: "",
    age: "",
    havePassport: "",
    state: "",
    city: "",
  });

  const handleBackButton = () => {
    if (level > 1) {
      setLevel(level - 1);
    }
  };

  const updateUserData = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValue((prev) => ({ ...prev, [name]: value }));
  };

  const validateCurrentStep = () => {
    const {
      firstName,
      lastName,
      contactNumber,
      email,
      password,
      confirmPassword,
      birthDate,
      age,
      havePassport,
      country,
      state,
      city,
    } = formValue;

    switch (level) {
      case 1:
        return firstName && lastName && contactNumber;
      case 2:
        return email && password && confirmPassword;
      case 3:
        return age && birthDate && havePassport;
      case 4:
        return country && state && city;
      default:
        return false;
    }
  };

  const handleNextButton = () => {
    if (!validateCurrentStep()) {
      return toast.error("Please fill all required fields");
    }
    if (level < 4) {
      setLevel(level + 1);
    }
  };

  const handleFinish = () => {
    if (!validateCurrentStep()) {
      return toast.error("Please fill all required fields");
    } else {
      toast.success("Congratulations! All steps completed.");
      console.log("Form submitted:", formValue);
    }
    setLevel(1);
  };

  return (
    <Col xs="12" className="p-0">
      <div>
        <div className="theme-form">
          <div className="wizard-4" id="wizard">
            <RegisterWizardList level={level} />
            <div className="step-container login-card">
              <div className="content">
                <div className="wizard-title">
                  <h2>{SignUpAccount}</h2>
                  <h6 className="c-o-light mb-4">{EnterDetails}</h6>
                </div>
                <div className="login-main">
                  <Form className="theme-form">
                    {level === 1 && <PersonalForm formValue={formValue} updateUserData={updateUserData} />}
                    {level === 2 && <AddressForm formValue={formValue} updateUserData={updateUserData} />}
                    {level === 3 && <MassageForm formValue={formValue} updateUserData={updateUserData} />}
                    {level === 4 && <VerifyForm formValue={formValue} updateUserData={updateUserData} />}
                  </Form>
                </div>
              </div>
            </div>
            <div className="action-bar">
              <div className="loader">Loading</div>
              <Button
                color="primary"
                className={`text-center ${level >= 4 ? "" : "buttonDisabled"}`}
                onClick={level >= 4 ? handleFinish : undefined}
              >
                {Finish}
              </Button>
              <Button
                color="primary"
                className={`text-center ${level < 4 ? "" : "buttonDisabled"}`}
                onClick={level < 4 ? handleNextButton : undefined}
              >
                {Next}
              </Button>
              <Button
                color="primary"
                outline
                className={`text-center ${level > 1 ? "" : "buttonDisabled"}`}
                onClick={handleBackButton}
                disabled={level <= 1}
              >
                {Previous}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default RegisterWizard;
