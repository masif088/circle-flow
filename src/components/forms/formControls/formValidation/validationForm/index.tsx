import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ValidationFormTitle } from "@/constants";
import { ValidationFormSubtitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import FormCard from "./FormCard";

const ValidationForm = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={ValidationFormTitle} span={ValidationFormSubtitle} />
        <CardBody>
          <FormCard />
        </CardBody>
      </Card>
    </Col>
  );
};
export default ValidationForm;
