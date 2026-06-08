import { City, FirstName, LastName, LooksGood, State, SubmitForm, UserName, Zip } from "@/constants";
import { Options } from "@/data/forms/FormControls";
import { FormInputs } from "@/types/forms";
import { useForm } from "react-hook-form";
import { Button, Col, Form, FormFeedback, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap";

const TooltipFormValidationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<FormInputs>();

  const onSubmit = () => {};

  return (
    <Form className="needs-validation custom-input" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Row className="g-3">
        <Col md="4" className="position-relative">
          <Label>{FirstName}</Label>
          <Input
            type="text"
            className={`${errors.firstName ? "is-invalid" : ""} ${
              isSubmitted && !errors.firstName ? "is-valid" : ""
            }`}
            placeholder="Mark"
            {...register("firstName", { required: "Please enter your valid name" })}
          />
          <FormFeedback tooltip valid>
            {LooksGood}
          </FormFeedback>
          {errors.firstName && <FormFeedback tooltip>{errors.firstName.message}</FormFeedback>}
        </Col>
        <Col md="4" className="position-relative">
          <Label>{LastName}</Label>
          <Input
            type="text"
            className={`${errors.lastName ? "is-invalid" : ""} ${
              isSubmitted && !errors.lastName ? "is-valid" : ""
            }`}
            placeholder="Otto"
            {...register("lastName", { required: "Please enter your valid name" })}
          />
          <FormFeedback tooltip valid>
            {LooksGood}
          </FormFeedback>
          {errors.lastName && <FormFeedback tooltip>{errors.lastName.message}</FormFeedback>}
        </Col>
        <Col md="4" className="position-relative">
          <Label>{UserName}</Label>
          <InputGroup className="has-validation">
            <InputGroupText>{"@"}</InputGroupText>
            <Input
              type="text"
              className={`${errors.username ? "is-invalid" : ""} ${
                isSubmitted && !errors.username ? "is-valid" : ""
              }`}
              placeholder="Otto"
              {...register("username", { required: "Please choose a unique and valid username." })}
            />
            {errors.username && <FormFeedback tooltip>{errors.username.message}</FormFeedback>}
          </InputGroup>
        </Col>
        <Col md="6" className="position-relative">
          <Label>{City}</Label>
          <Input
            type="text"
            className={`${errors.city ? "is-invalid" : ""} ${
              isSubmitted && !errors.city ? "is-valid" : ""
            }`}
            {...register("city", { required: "Please provide a valid city" })}
          />
          {errors.city && <FormFeedback tooltip>{errors.city.message}</FormFeedback>}
        </Col>
        <Col md="3" className="position-relative">
          <Label>{State}</Label>
          <select
            className={`form-select ${errors.state ? "is-invalid" : ""} ${
              isSubmitted && !errors.state ? "is-valid" : ""
            }`}
            {...register("state", { required: "Please provide a valid state" })}
          >
            {Options.map((item, index) => (
              <option value={item.value} key={index}>
                {item.label}
              </option>
            ))}
          </select>
          {errors.state && <FormFeedback tooltip>{errors.state.message}</FormFeedback>}
        </Col>
        <Col md="3" className="position-relative">
          <Label>{Zip}</Label>
          <Input
            type="text"
            className={`${errors.zip ? "is-invalid" : ""} ${isSubmitted && !errors.zip ? "is-valid" : ""}`}
            {...register("zip", { required: "Please provide a valid zip" })}
          />
          {errors.zip && <FormFeedback tooltip>{errors.zip.message}</FormFeedback>}
        </Col>
        <Col xs="12">
          <Button color="primary">{SubmitForm}</Button>
        </Col>
      </Row>
    </Form>
  );
};
export default TooltipFormValidationForm;
