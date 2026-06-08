import { EmailAddress, Href, Name, Phone } from "@/constants";
import { setEditData } from "@/redux/reducers/ContactSlice";
import { UpdateUserFormProps, UserCallbackUserType } from "@/types/contact";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Button, Col, Form, FormFeedback, Input, Label, Row } from "reactstrap";
import MoreInformationInputs from "./MoreInformationInputs";

export default function UpdateUserForm({ editData, userEditCallback }: UpdateUserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);

  const onUpdate = (updatedData: UserCallbackUserType) => {
    const withImageData = {
      ...editData,
      name: updatedData.name,
      surname: updatedData.surname,
      mobile: updatedData.mobile,
    };
    userEditCallback(false, withImageData);
    dispatch(setEditData(withImageData));
    alert("Contact Update successfully");
  };

  return (
    <div className="contact-editform ps-0">
      <Form onSubmit={handleSubmit(onUpdate)}>
        <Row className="g-3">
          <Col md={12}>
            <Label>{Name}</Label>
            <Row>
              <Col sm={6}>
                <input
                  type="text"
                  defaultValue={editData.name}
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  placeholder="First Name"
                  {...register("name", { required: true })}
                />
                {errors.name && <FormFeedback>{errors.name && "First name is required"}</FormFeedback>}
              </Col>
              <Col sm={6}>
                <input
                  type="text"
                  defaultValue={editData.surname}
                  className={`form-control ${errors.surname ? "is-invalid" : ""}`}
                  placeholder="Last Name"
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
              defaultValue={editData.email}
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              {...register("email", { required: true })}
            />
            {errors.email && <FormFeedback>{errors.email && "Please enter your email"}</FormFeedback>}
          </Col>
          <Col md={12}>
            <Label>{Phone}</Label>
            <Row className="g-3">
              <Col sm={6}>
                <input
                  type="number"
                  defaultValue={editData.mobile}
                  className={`form-control ${errors.mobile ? "is-invalid" : ""}`}
                  {...register("mobile", { required: true })}
                />
                {errors.mobile && <FormFeedback>{errors.mobile && "Please enter Mobile number"}</FormFeedback>}
              </Col>
              <Col sm={6}>
                <Input type="select">
                  <option>{"Mobile"}</option>
                  <option>{"Work"}</option>
                  <option>{"Others"}</option>
                </Input>
              </Col>
            </Row>
          </Col>
        </Row>
        {show ? (
          <MoreInformationInputs editData={editData} />
        ) : (
          <a className="ps-0 edit-information" href={Href} onClick={() => setShow(true)}>
            Edit More Information
          </a>
        )}
        <Button color="primary" className="update-contact me-1">
          {"Save"}
        </Button>
        <Button
          color="light-primary"
          className="button-light-primary"
          onClick={() => userEditCallback(false, editData as UserCallbackUserType)}
        >
          {"Cancel"}
        </Button>
      </Form>
    </div>
  );
}
