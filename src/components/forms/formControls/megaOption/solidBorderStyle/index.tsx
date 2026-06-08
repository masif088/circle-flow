import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { SolidBorderStyles } from "@/constants";
import { SolidBorderStyleData } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import CommonCardFooter from "../common/CommonCardFooter";
import SolidBorderStyleForm from "./SolidBorderStyleForm";

const SolidBorderStyle = () => {
  return (
    <Col sm="12" xxl="6" className="box-col-6">
      <Card>
        <CommonCardHeader title={SolidBorderStyles} span={SolidBorderStyleData} />
        <CardBody className="megaoptions-border-space-sm">
          <SolidBorderStyleForm />
        </CardBody>
        <CommonCardFooter footerClass="text-end" color1="primary" color2="light" />
      </Card>
    </Col>
  );
};

export default SolidBorderStyle;
