import { addApiSchema } from "@/schema";
import { AddApiModalProps, FormValues } from "@/types/manageApi";
import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import { Button, Col, Form, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap";

const AddApiModal: React.FC<AddApiModalProps> = ({ isOpen, toggle }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, dirtyFields },
    watch,
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver(addApiSchema),
    defaultValues: { apiName: "", apiKey: "" },
    mode: "onChange",
  });

  const formValues = watch();

  const onSubmit = (data: FormValues) => {
    console.log("Form Submitted:", data);
    toggle();
    reset();
  };

  const showValidState = (fieldName: keyof FormValues) => {
    return dirtyFields[fieldName] && !errors[fieldName] && formValues[fieldName] !== "";
  };

  return (
    <Modal centered size="md" isOpen={isOpen} toggle={toggle}>
      <div className="modal-content category-popup">
        <ModalHeader toggle={toggle} className="modal-title">
          ADD API
        </ModalHeader>
        <ModalBody className="p-0 custom-input">
          <div className="p-20">
            <Form onSubmit={handleSubmit(onSubmit)} noValidate>
              <Row className="g-3">
                <Col md="12">
                  <Label htmlFor="validationAPIName">
                    API Name<span className="txt-danger">*</span>
                  </Label>
                  <input
                    className={`form-control ${
                      errors.apiName ? "is-invalid" : showValidState("apiName") ? "is-valid" : ""
                    }`}
                    id="validationAPIName"
                    type="text"
                    placeholder="Enter your API name"
                    {...register("apiName")}
                  />
                  <div className="invalid-feedback">{errors.apiName?.message}</div>
                </Col>

                <Col md="12">
                  <Label htmlFor="validationAPIKey">
                    API Key<span className="txt-danger">*</span>
                  </Label>
                  <input
                    className={`form-control ${
                      errors.apiKey ? "is-invalid" : showValidState("apiKey") ? "is-valid" : ""
                    }`}
                    id="validationAPIKey"
                    type="text"
                    placeholder="3e4a9461-cb9b-4179-91be-2bf4998461d6"
                    {...register("apiKey")}
                  />
                  <div className="invalid-feedback">{errors.apiKey?.message}</div>
                </Col>

                <Col md="12" className="d-flex justify-content-end">
                  <Button color="primary" type="submit">
                    Create +
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        </ModalBody>
      </div>
    </Modal>
  );
};

export default AddApiModal;
