import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { DisabledOutlineSwitches } from "@/constants";
import { DisableOutlineSwitchData, DisableOutlineSwitchDataList } from "@/data/forms/FormWidget";
import { Card, CardBody, Col } from "reactstrap";
import CommonSwitchSpan from "./common/CommonSwitchSpan";

const DisabledOutlineSwitch = () => {
  return (
    <Col md="6">
      <Card className="title-line">
        <CommonCardHeader title={DisabledOutlineSwitches} span={DisableOutlineSwitchData} />
        <CardBody className="common-flex">
          {DisableOutlineSwitchDataList.map((item, index) => (
            <div className="d-flex" key={index}>
              <div className="flex-grow-1 text-end icon-state switch-outline">
                <CommonSwitchSpan key={index} color={item} />
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};

export default DisabledOutlineSwitch;
