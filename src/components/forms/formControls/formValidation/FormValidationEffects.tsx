import CommonCardHeader from "@/components/shared/CommonCardHeader";
import {
  ConfirmPassword,
  FormValidationEffectsTitle,
  FullName,
  Gmail,
  LooksGood,
  Password,
  SubmitForm,
} from "@/constants";
import { FormValidationEffectsSubtitle } from "@/data/forms/FormControls";
import { FormInputs } from "@/types/forms";
import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, FormFeedback, Input, Label, Row } from "reactstrap";

const FormValidationEffects = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<FormInputs>({
    mode: "onTouched",
  });

  const onSubmit = (data: FormInputs) => {
    console.log("Form data:", data);
  };

  const getValidationClass = (fieldName: keyof FormInputs) => {
    if (!touchedFields[fieldName]) return "";
    return errors[fieldName] ? "is-invalid" : "is-valid";
  };

  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={FormValidationEffectsTitle} span={FormValidationEffectsSubtitle} />
        <CardBody className="animated-form">
          <Form className="needs-validation custom-input" onSubmit={handleSubmit(onSubmit)}>
            <Row className="g-3">
              <Col xs="12" className="position-relative">
                <Label>{FullName}</Label>
                <Input
                  type="text"
                  className={`${getValidationClass("firstName")}`}
                  placeholder="Enter your name"
                  {...register("firstName", { required: "Please enter your valid name" })}
                />
                {touchedFields.firstName && errors.firstName && <FormFeedback>{errors.firstName.message}</FormFeedback>}
                {touchedFields.firstName && !errors.firstName && <FormFeedback valid>{LooksGood}</FormFeedback>}
              </Col>

              <Col xs="12" className="position-relative">
                <Label>{Gmail}</Label>
                <Input
                  type="email"
                  className={`${getValidationClass("Gmail")}`}
                  placeholder="pixelstrap@gmail.com"
                  {...register("Gmail", {
                    required: "Please enter your valid Gmail",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  autoComplete="off"
                />
                {touchedFields.Gmail && errors.Gmail && <FormFeedback>{errors.Gmail.message}</FormFeedback>}
                {touchedFields.Gmail && !errors.Gmail && <FormFeedback valid>{LooksGood}</FormFeedback>}
              </Col>

              <Col lg="6" className="position-relative">
                <Label>{Password}</Label>
                <Input
                  type="password"
                  className={`${getValidationClass("password")}`}
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "Please enter your valid password",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  autoComplete="off"
                />
                {touchedFields.password && errors.password && <FormFeedback>{errors.password.message}</FormFeedback>}
                {touchedFields.password && !errors.password && <FormFeedback valid>{LooksGood}</FormFeedback>}
              </Col>

              <Col lg="6" className="position-relative">
                <Label>{ConfirmPassword}</Label>
                <Input
                  type="password"
                  className={`${getValidationClass("ConfirmPassword")}`}
                  placeholder="Enter your confirm password"
                  {...register("ConfirmPassword", {
                    required: "Please confirm your password",
                    validate: (value, { password }) => value === password || "Passwords do not match",
                  })}
                  autoComplete="off"
                />
                {touchedFields.ConfirmPassword && errors.ConfirmPassword && (
                  <FormFeedback>{errors.ConfirmPassword.message}</FormFeedback>
                )}
                {touchedFields.ConfirmPassword && !errors.ConfirmPassword && (
                  <FormFeedback valid>{LooksGood}</FormFeedback>
                )}
              </Col>

              <Col xs="6">
                <Button color="primary" type="submit">
                  {SubmitForm}
                </Button>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};
export default FormValidationEffects;
