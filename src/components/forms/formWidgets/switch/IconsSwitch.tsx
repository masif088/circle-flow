import { Card, CardBody, Col, Label } from "reactstrap";
import { IconsSwitches } from "@/constants";
import CommonSwitchSpan from "./common/CommonSwitchSpan";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { IconSwitchData, IconSwitchDataList } from "@/data/forms/FormWidget";

const IconsSwitch = () => {
  return (
    <Col xl="4" sm="6">
      <Card className="title-line">
        <CommonCardHeader title={IconsSwitches} span={IconSwitchData} />
        <CardBody className="common-flex flex-column switch-wrapper">
          {IconSwitchDataList.map(({ color, text }, index) => (
            <div className="d-flex align-items-center" key={index}>
              <div className="text-end icon-state">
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

export default IconsSwitch;
