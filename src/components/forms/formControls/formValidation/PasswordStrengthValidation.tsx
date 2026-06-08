import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { EmailAddress, LooksGood, Password, PasswordStrengthTitle } from "@/constants";
import { PasswordStrengthSubtitle } from "@/data/forms/FormControls";
import { FormInputs } from "@/types/forms";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, FormFeedback, Input, Label, Progress } from "reactstrap";

const PasswordStrengthValidation = () => {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const toggle = () => setPasswordVisible(!isPasswordVisible);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [strengthColor, setStrengthColor] = useState("danger");
  const [requirements, setRequirements] = useState({
    length: false,
    lowercase: false,
    uppercase: false,
    number: false,
    specialChar: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<FormInputs>({
    mode: "onTouched",
  });

  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    const newRequirements = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    };

    setRequirements(newRequirements);

    strength += newRequirements.length ? 20 : 0;
    strength += newRequirements.lowercase ? 20 : 0;
    strength += newRequirements.uppercase ? 20 : 0;
    strength += newRequirements.number ? 20 : 0;
    strength += newRequirements.specialChar ? 20 : 0;

    setPasswordStrength(strength);

    if (strength >= 80) setStrengthColor("success");
    else if (strength >= 40) setStrengthColor("warning");
    else setStrengthColor("danger");
  };

  const onSubmit = (data: FormInputs) => {
    console.log("Form submitted:", data);
  };

  const getValidationClass = (fieldName: keyof FormInputs) => {
    if (!isSubmitted) return "";
    return errors[fieldName] ? "is-invalid" : "is-valid";
  };

  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={PasswordStrengthTitle} span={PasswordStrengthSubtitle} />
        <CardBody>
          <div className="horizontal-login">
            <Form className="needs-validation custom-input" onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <Label>{EmailAddress}</Label>
                <Input
                  type="email"
                  className={`${getValidationClass("Gmail")}`}
                  placeholder="Enter your email"
                  {...register("Gmail", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Please provide a valid email.",
                    },
                  })}
                />
                {isSubmitted && errors.Gmail && <FormFeedback>{errors.Gmail.message}</FormFeedback>}
                {isSubmitted && !errors.Gmail && <FormFeedback valid>{LooksGood}</FormFeedback>}
              </div>

              <div className="mb-3">
                <Label>{Password}</Label>
                <Input
                  type={isPasswordVisible ? "text" : "password"}
                  className={`${getValidationClass("password")}`}
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "Please provide a valid password.",
                    onChange: (e) => checkPasswordStrength(e.target.value),
                  })}
                />
                <div className="show-hide pb-3 pl-3" onClick={toggle}>
                  <span className={` ${!isPasswordVisible ? "show" : ""}`}>
                    <i className={`fa fa-eye ${!isPasswordVisible ? "fa-eye" : "fa-eye-slash"}`}></i>
                  </span>
                </div>
                {isSubmitted && errors.password && <FormFeedback>{errors.password.message}</FormFeedback>}
                {isSubmitted && !errors.password && <FormFeedback valid>{LooksGood}</FormFeedback>}

                <Progress value={passwordStrength} color={strengthColor} className="mb-2" />
                <ul className="pwd-strength">
                  <li className={requirements.lowercase && requirements.uppercase ? "text-success" : ""}>
                    <i
                      className={`fa ${requirements.lowercase && requirements.uppercase ? "fa-check" : "fa-circle"}`}
                    ></i>{" "}
                    Lowercase & Uppercase
                  </li>
                  <li className={requirements.number ? "text-success" : ""}>
                    <i className={`fa ${requirements.number ? "fa-check" : "fa-circle"}`}></i> Number (0-9)
                  </li>
                  <li className={requirements.specialChar ? "text-success" : ""}>
                    <i className={`fa ${requirements.specialChar ? "fa-check" : "fa-circle"}`}></i> Special Character
                    (!@#$%^&amp;*)
                  </li>
                  <li className={requirements.length ? "text-success" : ""}>
                    <i className={`fa ${requirements.length ? "fa-check" : "fa-circle"}`}></i> At least 8 Characters
                  </li>
                </ul>
              </div>

              <Col xs="12">
                <Button color="primary" type="submit">
                  Submit
                </Button>
              </Col>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PasswordStrengthValidation;
