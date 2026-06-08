import { Card, CardBody, Col } from "reactstrap";
import CommonCardFooter from "../common/CommonCardFooter";
import VerticalStyleForm from "./VerticalStyleForm";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { VerticalStyles } from "@/constants";
import { VerticalStyleData } from "@/data/forms/FormControls";

const VerticalStyle = () => {
  return (
    <Col sm="12" xxl="6" className="box-col-12">
      <Card>
        <CommonCardHeader title={VerticalStyles} span={VerticalStyleData} />
        <CardBody className="mb-5">
          <VerticalStyleForm />
        </CardBody>
        <CommonCardFooter footerClass="text-end" color1="primary" color2="light" />
      </Card>
    </Col>
  );
};

export default VerticalStyle;
