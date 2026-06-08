import { FormData } from "@/types/projects";
import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row } from "reactstrap";
import DetailsAndDocument from "./DetailsAndDocument";
import ProjectSection from "./ProjectSection";
import TitleAndClientSection from "./TitleAndClientSection";

const ProjectCreate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<FormData>();

  const onSubmit = () => {};

  const getValidationClass = (fieldName: keyof FormData) => {
    console.log(errors[fieldName]);
    if (!isSubmitted) return "";
    return errors[fieldName] ? "is-invalid" : "is-valid";
  };

  return (
    <Col xs="12">
      <Card className="create-project-form custom-input">
        <CardBody>
          <Row>
            <Col xs="12">
              <Form className="row g-3 needs-validation" onSubmit={handleSubmit(onSubmit)}>
                <TitleAndClientSection
                  isSubmitted={isSubmitted}
                  getValidationClass={getValidationClass}
                  errors={errors}
                  register={register}
                />
                <ProjectSection
                  isSubmitted={isSubmitted}
                  getValidationClass={getValidationClass}
                  errors={errors}
                  register={register}
                />
                <DetailsAndDocument
                  isSubmitted={isSubmitted}
                  getValidationClass={getValidationClass}
                  errors={errors}
                  register={register}
                />
                <Col xs={12}>
                  <div className="common-flex justify-content-end">
                    <Button color="primary" type="submit">
                      Add
                    </Button>
                    <Button color="secondary" type="button">
                      Cancel
                    </Button>
                  </div>
                </Col>
              </Form>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ProjectCreate;
