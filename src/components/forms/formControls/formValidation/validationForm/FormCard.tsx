import {
  ChooseFile,
  City,
  DescriptionLabel,
  FirstName,
  LooksGood,
  Password,
  State,
  SubmitForm,
  Zip,
} from "@/constants";
import { Options } from "@/data/forms/FormControls";
import { FormInputs } from "@/types/forms";
import { useForm } from "react-hook-form";
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Row } from "reactstrap";
import RadioPayMethod from "../../../common/RadioPayMethod";

const FormCard = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<FormInputs>();

  const onSubmit = () => {};

  const getValidationClass = (fieldName: keyof FormInputs) => {
    console.log(errors[fieldName]);
    if (!isSubmitted) return "";
    return errors[fieldName] ? "is-invalid" : "is-valid";
  };

  return (
    <Form className="needs-validation custom-input" onSubmit={handleSubmit(onSubmit)}>
      <Row className="g-3">
        <Col xs="12">
          <Label>{FirstName}</Label>
          <Input
            type="text"
            className={`${getValidationClass("firstName")}`}
            placeholder="Mark"
            {...register("firstName", { required: "Please enter your valid name" })}
          />
          {isSubmitted && errors.firstName && <FormFeedback>{errors.firstName.message}</FormFeedback>}
          {isSubmitted && !errors.firstName && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col xs="12">
          <Col sm="12">
            <Label className="col-form-label">{Password}</Label>
          </Col>
          <Input
            type="password"
            className={`${getValidationClass("password")}`}
            {...register("password", { required: "Please enter your valid password" })}
            autoComplete="off"
          />
          {isSubmitted && errors.password && <FormFeedback>{errors.password.message}</FormFeedback>}
          {isSubmitted && !errors.password && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col xs="12" className="position-relative">
          <Label>{State}</Label>
          <select
            className={`form-select ${getValidationClass("state")}`}
            {...register("state", { required: "Please provide a valid state" })}
          >
            {Options.map((item, index) => (
              <option value={item.value} key={index}>
                {item.label}
              </option>
            ))}
          </select>
          {isSubmitted && errors.state && <FormFeedback>{errors.state.message}</FormFeedback>}
          {isSubmitted && !errors.state && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col md="6">
          <Label>{City}</Label>
          <Input
            type="text"
            className={`${getValidationClass("city")}`}
            {...register("city", { required: "Please provide a valid city" })}
          />
          {isSubmitted && errors.city && <FormFeedback>{errors.city.message}</FormFeedback>}
          {isSubmitted && !errors.city && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col md="6">
          <Label>{Zip}</Label>
          <Input
            type="text"
            className={`${getValidationClass("zip")}`}
            {...register("zip", { required: "Please provide a valid zip" })}
          />
          {isSubmitted && errors.zip && <FormFeedback>{errors.zip.message}</FormFeedback>}
          {isSubmitted && !errors.zip && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <RadioPayMethod colClass="col-12" />

        <Col xs="12">
          <select
            className={`form-select ${getValidationClass("theme")}`}
            {...register("theme", { required: "Invalid form file selected" })}
          >
            <option value="">{"Select Your Favorite Pixelstrap theme"}</option>
            <option value="1">{"Mofi"}</option>
            <option value="2">{"Tivo"}</option>
            <option value="3">{"Wingo"}</option>
          </select>
          {isSubmitted && errors.theme && <FormFeedback>{errors.theme.message}</FormFeedback>}
          {isSubmitted && !errors.theme && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col xs="12">
          <Label>{ChooseFile}</Label>
          <Input
            type="file"
            className={`${getValidationClass("file")}`}
            {...register("file", { required: "Invalid form file selected" })}
          />
          {isSubmitted && errors.file && <FormFeedback>{errors.file.message}</FormFeedback>}
          {isSubmitted && !errors.file && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col xs="12">
          <Label>{DescriptionLabel}</Label>
          <textarea
            className={`form-control ${getValidationClass("description")}`}
            {...register("description", { required: "Please enter a message in the textarea." })}
          />
          {isSubmitted && errors.description && <FormFeedback>{errors.description.message}</FormFeedback>}
          {isSubmitted && !errors.description && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </Col>

        <Col xs="12">
          <FormGroup check>
            <Input
              type="checkbox"
              id="invalidCheck"
              className={`form-check-input ${getValidationClass("acceptTerms")} ${
                errors.acceptTerms ? "border-danger" : ""
              }`}
              {...register("acceptTerms", {
                required: "You must agree before submitting.",
              })}
            />
            <Label htmlFor="invalidCheck" className={`${errors.acceptTerms ? "text-danger" : ""}`} check>
              {"Agree to terms and conditions"}
            </Label>
            {isSubmitted && errors.acceptTerms && <FormFeedback>{errors.acceptTerms.message}</FormFeedback>}
            {isSubmitted && !errors.acceptTerms && <FormFeedback valid>{LooksGood}</FormFeedback>}
          </FormGroup>
        </Col>

        <Col xs="12">
          <Button color="primary" type="submit">
            {SubmitForm}
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default FormCard;
