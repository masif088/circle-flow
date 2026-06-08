import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { HorizontalStyles } from "@/constants";
import { HorizontalStyleData } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import CommonCardFooter from "../common/CommonCardFooter";
import HorizontalStyleForm from "./HorizontalStyleForm";

const HorizontalStyle = () => {
  return (
    <Col sm="12" xxl="6" className="box-col-12">
      <Card>
        <CommonCardHeader title={HorizontalStyles} span={HorizontalStyleData} />
        <CardBody>
          <HorizontalStyleForm />
        </CardBody>
        <CommonCardFooter footerClass="text-end" color1="primary" btn1Class="m-r-15" color2="light" />
      </Card>
    </Col>
  );
};

export default HorizontalStyle;
