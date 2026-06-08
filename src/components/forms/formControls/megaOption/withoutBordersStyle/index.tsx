import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { WithoutBordersStyles } from "@/constants";
import { WithoutBorderData } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import CommonCardFooter from "../common/CommonCardFooter";
import WithoutBordersStyleForm from "./WithoutBordersStyleForm";

const WithoutBordersStyle = () => {
  return (
    <Col sm="12" xxl="6" className="box-col-6">
      <Card>
        <CommonCardHeader title={WithoutBordersStyles} span={WithoutBorderData} />
        <CardBody>
          <WithoutBordersStyleForm />
        </CardBody>
        <CommonCardFooter footerClass="text-end" color1="primary" color2="light" />
      </Card>
    </Col>
  );
};

export default WithoutBordersStyle;
