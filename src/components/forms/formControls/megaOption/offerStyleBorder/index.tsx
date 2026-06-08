import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { OfferStyleBorders } from "@/constants";
import { OfferBorderStyleData } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import CommonCardFooter from "../common/CommonCardFooter";
import OfferStyleBorderForm from "./OfferStyleBorderForm";

const OfferStyleBorder = () => {
  return (
    <Col sm="12" xxl="6" className="box-col-6">
      <Card>
        <CommonCardHeader title={OfferStyleBorders} span={OfferBorderStyleData} />
        <CardBody className="megaoptions-border-space-sm">
          <OfferStyleBorderForm />
        </CardBody>
        <CommonCardFooter footerClass="text-end" color1="primary" color2="light" />
      </Card>
    </Col>
  );
};

export default OfferStyleBorder;
