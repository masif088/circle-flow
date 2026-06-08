import { ReviewProductModalType } from "@/types/products";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Rating } from "react-simple-star-rating";
import { Button, Col, Form, FormFeedback, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap";

const ReviewProductModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<ReviewProductModalType>();

  const onSubmit = (data: ReviewProductModalType) => {
    toggle();
    console.log("Category Submitted:", data);
  };

  const getValidationClass = (fieldName: keyof ReviewProductModalType) => {
    if (!isSubmitted) return "";
    return errors[fieldName] ? "is-invalid" : "is-valid";
  };

  return (
    <div className="review-title-2">
      <h5>Review this product</h5>
      <p>Let other customers know what you think</p>
      <Button color="primary" onClick={toggle}>
        Write a Review
      </Button>
      <Modal className="custom-input" isOpen={modal} toggle={toggle} centered size="lg">
        <ModalHeader toggle={toggle}>Write a Review</ModalHeader>
        <ModalBody>
          <div className="product-review-rating pb-3">
            <span className="pe-2">Rating</span>
            <Rating initialValue={3} size={20} />
          </div>
          <Form className="needs-validation" onSubmit={handleSubmit(onSubmit)}>
            <Row className="g-3">
              <Col md="12">
                <Label htmlFor="validationCustom01">Name</Label>
                <input
                  className={`form-control ${getValidationClass("name")}`}
                  id="validationCustom01"
                  placeholder="Please enter a name."
                  {...register("name", {
                    required: "Please choose a category name.",
                  })}
                />
                {isSubmitted && errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
                {isSubmitted && !errors.name && <FormFeedback valid>Looks good!</FormFeedback>}
              </Col>
              <Col xs="12">
                <Label htmlFor="validationTextarea">Your Review</Label>
                <input
                  className={`form-control ${getValidationClass("review")}`}
                  type="textarea"
                  id="validationTextarea"
                  placeholder="Please enter a review in the textarea."
                  {...register("review", {
                    required: "Please choose a category name.",
                  })}
                />
                {isSubmitted && errors.review && <FormFeedback>{errors.review.message}</FormFeedback>}
                {isSubmitted && !errors.review && <FormFeedback valid>Looks good!</FormFeedback>}
              </Col>
              <Col xs="12">
                <Button color="primary" type="submit">
                  Submit Review
                </Button>
              </Col>
            </Row>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default ReviewProductModal;
