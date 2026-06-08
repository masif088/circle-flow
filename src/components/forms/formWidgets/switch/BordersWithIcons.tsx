import { Card, CardBody, Col, Label } from "reactstrap";
import { BordersWithIcon } from "@/constants";
import CommonSwitchSpan from "./common/CommonSwitchSpan";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BorderIconSwitchData, BorderIconSwitchDataList } from "@/data/forms/FormWidget";

const BordersWithIcons = () => {
  return (
    <Col xl="4">
      <Card className="title-line">
        <CommonCardHeader title={BordersWithIcon} span={BorderIconSwitchData} />
        <CardBody className="common-flex flex-column switch-wrapper ">
          {BorderIconSwitchDataList.map(({ color, text }, index) => (
            <div className="d-flex align-items-center" key={index}>
              <div className="text-end icon-state switch-outline">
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

export default BordersWithIcons;
