import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { TooltipFormValidationTitle } from "@/constants";
import { TooltipFormValidationSubtitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import TooltipFormValidationForm from "./TooltipFormValidationForm";

const TooltipFormValidation = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={TooltipFormValidationTitle} span={TooltipFormValidationSubtitle} />
        <CardBody>
          <TooltipFormValidationForm />
        </CardBody>
      </Card>
    </Col>
  );
};
export default TooltipFormValidation;
