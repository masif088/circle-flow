import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { SwitchWithIcon } from "@/constants";
import { SwitchIconData, SwitchIconDataList } from "@/data/forms/FormWidget";
import { Card, CardBody, Col, Input, Label } from "reactstrap";

const SwitchWithIcons = () => {
  return (
    <Col md="12">
      <Card className="title-line">
        <CommonCardHeader title={SwitchWithIcon} span={SwitchIconData} />
        <CardBody className="common-flex switch-wrapper">
          {SwitchIconDataList.map(({ label, flexClass, defaultChecked, disabled }, index) => (
            <div className="d-flex" key={index}>
              <Label className="col-form-label m-r-10" check>
                {label}
              </Label>
              <div className={`flex-grow-1 text-end icon-state ${flexClass}`}>
                <Label className="switch">
                  <Input type="checkbox" defaultChecked={defaultChecked} disabled={disabled} />
                  <span className="switch-state"></span>
                </Label>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};

export default SwitchWithIcons;
