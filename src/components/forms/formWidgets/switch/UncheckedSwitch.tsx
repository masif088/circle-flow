import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { UncheckedSwitches } from "@/constants";
import { UncheckedSwitchData, UncheckedSwitchDataList } from "@/data/forms/FormWidget";
import { Card, CardBody, Col, Label } from "reactstrap";
import CommonSwitchSpan from "./common/CommonSwitchSpan";

const UncheckedSwitch = () => {
  return (
    <Col xl="4" sm="6">
      <Card className="title-line">
        <CommonCardHeader title={UncheckedSwitches} span={UncheckedSwitchData} />
        <CardBody className="common-flex flex-column switch-wrapper">
          {UncheckedSwitchDataList.map(({ color, text }, index) => (
            <div className="d-flex align-items-center" key={index}>
              <div className="text-end">
                <CommonSwitchSpan color={color} defaultChecked />
              </div>
              <Label className="m-l-10" check>
                {text}
              </Label>
            </div>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};

export default UncheckedSwitch;
