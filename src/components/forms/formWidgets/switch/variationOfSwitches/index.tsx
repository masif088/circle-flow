import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { VariationOfSwitche } from "@/constants";
import { VariationSwitchData } from "@/data/forms/FormWidget";
import { Card, CardBody, Col } from "reactstrap";
import { VariationOfSwitchOne } from "./VariationOfSwitchOne";
import { VariationOfSwitchTwo } from "./VariationOfSwitchTwo";

const VariationOfSwitches = () => {
  return (
    <Col md="6">
      <Card className="title-line">
        <CommonCardHeader title={VariationOfSwitche} span={VariationSwitchData} />
        <CardBody className="common-flex">
          <ul className="tg-list common-flex">
            <VariationOfSwitchOne />
            <VariationOfSwitchTwo />
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default VariationOfSwitches;
