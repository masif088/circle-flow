import { LooksGood } from "@/constants";
import { projectCreateType } from "@/types/projects";
import { Col, FormFeedback, FormGroup, Input, Label } from "reactstrap";

const DetailsAndDocument: React.FC<projectCreateType> = ({ isSubmitted, getValidationClass, errors, register }) => {
  return (
    <>
      <Col xs={12}>
        <FormGroup>
          <Label for="validationTextarea">Details</Label>
          <textarea
            rows={4}
            className={`form-control ${getValidationClass("details")}`}
            placeholder="Enter Project details"
            {...register("details", { required: "Please enter your valid details" })}
          />
          {isSubmitted && errors.details && <FormFeedback>{errors.details.message}</FormFeedback>}
          {isSubmitted && !errors.details && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xs={12}>
        <FormGroup>
          <Label for="formFileMultiple">Upload Documents</Label>
          <Input
            type="file"
            multiple
            className={`${getValidationClass("documents")}`}
            {...register("documents", { required: "Please enter your valid documents" })}
          />
          {isSubmitted && errors.documents && <FormFeedback>{errors.documents.message}</FormFeedback>}
          {isSubmitted && !errors.documents && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
    </>
  );
};
export default DetailsAndDocument;
