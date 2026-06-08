import { EmailAddress, FirstName, LastName, PhoneNumber } from "@/constants";
import { createUser } from "@/redux/reducers/ContactSlice";
import { AddContactFormProps, ContactFormProps } from "@/types/contact";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Button, Col, Form, FormFeedback, Input, Label, Row } from "reactstrap";

export default function AddContactForm({ setModal, toggle }: AddContactFormProps) {
  const [validate, setValidate] = useState(false);
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormProps>();
  const addContact: SubmitHandler<ContactFormProps> = (data) => {
    if (data) {
      setValidate(true);
      dispatch(createUser({ data, defaultUser: `user/user.png` }));
      setModal(false);
    } else {
      console.error("Please check your details");
    }
  };
  return (
    <Form className="form-bookmark needs-validation" onSubmit={handleSubmit(addContact)} noValidate>
      <Row className="g-3">
        <Col md={12}>
          <Row className="g-3">
            <Col sm={6}>
              <Label>{FirstName}</Label>
              <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""} ${
                  validate && !errors.name ? "is-valid" : ""
                }`}
                placeholder="Enter first name"
                {...register("name", { required: true })}
              />
              {errors.name && <FormFeedback>{errors.name && "First name is required"}</FormFeedback>}
            </Col>
            <Col sm={6}>
              <Label htmlFor="con-lastName">{LastName}</Label>
              <input
                type="text"
                className={`form-control ${errors.surname ? "is-invalid" : ""} ${
                  validate && !errors.surname ? "is-valid" : ""
                }`}
                placeholder="Enter last name"
                {...register("surname", { required: true })}
              />
              {errors.surname && <FormFeedback>{errors.surname && "Last name is required"}</FormFeedback>}
            </Col>
          </Row>
        </Col>
        <Col md={12}>
          <Label>{EmailAddress}</Label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""} ${
              validate && !errors.email ? "is-valid" : ""
            }`}
            placeholder="pixelstrap@gmail.com"
            {...register("email", { required: true })}
          />
          {errors.email && <FormFeedback>{errors.email && "Please enter your email."}</FormFeedback>}
        </Col>
        <Col md={12}>
          <Row className="g-3">
            <Col sm={6}>
              <Label>{PhoneNumber}</Label>
              <input
                type="number"
                className={`form-control ${errors.mobile ? "is-invalid" : ""} ${
                  validate && !errors.mobile ? "is-valid" : ""
                }`}
                placeholder="Enter your phone number"
                {...register("mobile", { required: true })}
              />
              {errors.mobile && (
                <FormFeedback>{errors.mobile && "Please enter your 10 digit mobile number"}</FormFeedback>
              )}
            </Col>
            <Col sm={6}>
              <Label htmlFor="con-category">Contact Type</Label>
              <Input type="select" id="con-category">
                <option>Choose Contact Type</option>
                <option>{"Mobile"}</option>
                <option>{"Work"}</option>
                <option>{"Others"}</option>
              </Input>
            </Col>
          </Row>
        </Col>
      </Row>
      <Button color="primary" className="me-2">
        {"Save"}
      </Button>
      <Button color="secondary" onClick={toggle}>
        {"Cancel"}
      </Button>
    </Form>
  );
}
