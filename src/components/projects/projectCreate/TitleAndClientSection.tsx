import { LooksGood } from "@/constants";
import { projectCreateType } from "@/types/projects";
import { Col, FormFeedback, FormGroup, Input, Label } from "reactstrap";

const TitleAndClientSection: React.FC<projectCreateType> = ({ isSubmitted, getValidationClass, errors, register }) => {
  return (
    <>
      <Col md={6}>
        <FormGroup>
          <Label for="projectName">Project Name</Label>
          <Input
            type="text"
            className={`${getValidationClass("projectName")}`}
            placeholder="Project Name"
            {...register("projectName", { required: "Please enter your valid projectName" })}
          />
          {isSubmitted && errors.projectName && <FormFeedback>{errors.projectName.message}</FormFeedback>}
          {isSubmitted && !errors.projectName && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col md={6}>
        <FormGroup>
          <Label for="clientName">Client Name</Label>
          <Input
            type="text"
            className={`${getValidationClass("clientName")}`}
            placeholder="Client Name"
            {...register("clientName", { required: "Please enter your valid clientName" })}
          />
          {isSubmitted && errors.clientName && <FormFeedback>{errors.clientName.message}</FormFeedback>}
          {isSubmitted && !errors.clientName && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
    </>
  );
};
export default TitleAndClientSection;
