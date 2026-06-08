import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { FormControlSizings, FormControlSizingsPlaceholder } from "@/constants";
import { FormControlSizingSubtitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Input } from "reactstrap";

const FormControlSizing = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={FormControlSizings} span={FormControlSizingSubtitle} />
        <CardBody>
          <Input bsSize="sm" type="text" placeholder={FormControlSizingsPlaceholder} />
        </CardBody>
      </Card>
    </Col>
  );
};

export default FormControlSizing;
