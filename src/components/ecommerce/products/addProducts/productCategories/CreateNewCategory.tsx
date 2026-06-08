import { CategoryFormInputs, CreateNewCategoryType } from "@/types/products";
import { useForm } from "react-hook-form";
import SimpleMdeReact from "react-simplemde-editor";
import { Button, Col, Form, FormFeedback, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap";

const CreateNewCategory: React.FC<CreateNewCategoryType> = ({ modal, toggle }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
    setValue,
  } = useForm<CategoryFormInputs>();

  const onSubmit = (data: CategoryFormInputs) => {
    console.log("Category Submitted:", data);
    toggle();
  };

  const getValidationClass = (fieldName: keyof CategoryFormInputs) => {
    if (!isSubmitted) return "";
    return errors[fieldName] ? "is-invalid" : "is-valid";
  };

  return (
    <Modal fade isOpen={modal} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>Add Categories</ModalHeader>
      <ModalBody className="p-0 custom-input">
        <div className="text-start">
          <div className="p-20">
            <Form className="needs-validation" onSubmit={handleSubmit(onSubmit)}>
              <Row className="g-3">
                <Col md="6">
                  <Label htmlFor="validationCategory">
                    Category Name<span className="txt-danger">*</span>
                  </Label>
                  <input
                    id="validationCategory"
                    className={`form-control ${getValidationClass("categoryName")}`}
                    placeholder="Enter your category name"
                    {...register("categoryName", {
                      required: "Please choose a category name.",
                    })}
                  />
                  {isSubmitted && errors.categoryName && <FormFeedback>{errors.categoryName.message}</FormFeedback>}
                  {isSubmitted && !errors.categoryName && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="6">
                  <Label htmlFor="validationSlug">
                    Slug<span className="txt-danger">*</span>
                  </Label>
                  <input
                    id="validationSlug"
                    className={`form-control ${getValidationClass("slug")}`}
                    placeholder="Enter slug"
                    {...register("slug", { required: "Please choose a slug name." })}
                  />
                  {isSubmitted && errors.slug && <FormFeedback>{errors.slug.message}</FormFeedback>}
                  {isSubmitted && !errors.slug && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="12">
                  <Label>
                    Parent Category<span className="txt-danger">*</span>
                  </Label>
                  <select
                    className={`form-select ${getValidationClass("parentCategory")}`}
                    {...register("parentCategory", {
                      required: "Please choose a parent category.",
                    })}
                  >
                    <option value="">Select...</option>
                    <option>T-shirts</option>
                    <option value="Purse">Purse</option>
                    <option value="Cameras">Cameras</option>
                    <option value="Shoes">Shoes</option>
                    <option value="Handbags">Handbags</option>
                    <option value="Sleepers">Sleepers</option>
                    <option value="Watches">Watches</option>
                  </select>
                  {isSubmitted && errors.parentCategory && <FormFeedback>{errors.parentCategory.message}</FormFeedback>}
                  {isSubmitted && !errors.parentCategory && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="6">
                  <Label>
                    Category Type<span className="txt-danger">*</span>
                  </Label>
                  <select
                    className={`form-select ${getValidationClass("categoryType")}`}
                    {...register("categoryType", {
                      required: "Please choose a category type.",
                    })}
                  >
                    <option value="">Select...</option>
                    <option>Electronic</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Footwear">Footwear</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Furniture">Furniture</option>
                  </select>
                  {isSubmitted && errors.categoryType && <FormFeedback>{errors.categoryType.message}</FormFeedback>}
                  {isSubmitted && !errors.categoryType && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="6">
                  <Label>
                    Category Status<span className="txt-danger">*</span>
                  </Label>
                  <select
                    className={`form-select ${getValidationClass("categoryStatus")}`}
                    {...register("categoryStatus", {
                      required: "Please choose a category status.",
                    })}
                  >
                    <option value="">Select...</option>
                    <option>Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                  {isSubmitted && errors.categoryStatus && <FormFeedback>{errors.categoryStatus.message}</FormFeedback>}
                  {isSubmitted && !errors.categoryStatus && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="12">
                  <Label htmlFor="validationDescription">Category Description</Label>
                  <input
                    type="textarea"
                    id="validationDescription"
                    className={`form-control ${getValidationClass("description")}`}
                    placeholder="Description here..."
                    {...register("description", {
                      required: "Please enter a category description.",
                    })}
                  />
                  {isSubmitted && errors.description && <FormFeedback>{errors.description.message}</FormFeedback>}
                  {isSubmitted && !errors.description && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col xs="12">
                  <div className="main-divider">
                    <div className="divider-body">
                      <h6>SEO Tags</h6>
                    </div>
                  </div>
                </Col>
                <Col lg="6">
                  <Label htmlFor="validationMetaTitle1">
                    Meta Title<span className="txt-danger">*</span>
                  </Label>
                  <input
                    id="validationMetaTitle1"
                    className={`form-control ${getValidationClass("metaTitle")}`}
                    placeholder="Enter meta title"
                    {...register("metaTitle", {
                      required: "Please choose a meta title.",
                    })}
                  />
                  {isSubmitted && errors.metaTitle && <FormFeedback>{errors.metaTitle.message}</FormFeedback>}
                  {isSubmitted && !errors.metaTitle && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col lg="6">
                  <Label htmlFor="validationKeywords">
                    Meta Keywords<span className="txt-danger">*</span>
                    <span className="c-o-light">&nbsp;(In comma separated)</span>
                  </Label>
                  <input
                    id="validationKeywords"
                    className={`form-control ${getValidationClass("metaKeywords")}`}
                    placeholder="Enter meta keywords"
                    {...register("metaKeywords", {
                      required: "Please enter meta keywords (comma separated).",
                    })}
                  />
                  {isSubmitted && errors.metaKeywords && <FormFeedback>{errors.metaKeywords.message}</FormFeedback>}
                  {isSubmitted && !errors.metaKeywords && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="12">
                  <Label>Meta Description</Label>
                  <div className={`toolbar-box ${getValidationClass("metaDescription")}`}>
                    <SimpleMdeReact
                      options={{ autofocus: true, spellChecker: false }}
                      onChange={(value) => setValue("metaDescription", value, { shouldValidate: true })}
                    />
                  </div>
                  {isSubmitted && errors.metaDescription && (
                    <FormFeedback>{errors.metaDescription.message}</FormFeedback>
                  )}
                  {isSubmitted && !errors.metaDescription && <FormFeedback valid>Looks good!</FormFeedback>}
                </Col>
                <Col md="12" className="d-flex justify-content-end">
                  <Button type="button" color="light-primary" className="button-light-primary" onClick={toggle}>
                    Cancel
                  </Button>
                  <Button type="submit" color="primary" className="ms-2">
                    Create +
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default CreateNewCategory;
