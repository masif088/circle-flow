import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ButtonGroupsData, ButtonGroupsIcon, ButtonGroupSizes, CardHeaderData } from "@/data/buttons/Buttons";
import { ButtonGroupData } from "@/types/buttons";
import { Button, Col, Row } from "reactstrap";

const ButtonGroups = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.ButtonGroups} bodyClass="btn-groups">
        <Row className="g-3">
          <Col xxl="4" md="6" className="box-col-6">
            <div className="card-wrapper border rounded-3 h-100">
              <h6 className="sub-title fw-bold">Button Group Variation</h6>
              <div className="button-wrapper button-variation">
                {ButtonGroupsData.map((group, index) => (
                  <div className={group.classes} key={index}>
                    {group.buttons.map((btn, i) => (
                      <Button className={btn.className} key={i} color="transparent">
                        {btn.text}
                      </Button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Col>
          <Col xxl="4" md="6" className="box-col-6">
            <div className="card-wrapper border rounded-3 h-100">
              <h6 className="sub-title fw-bold">Outline Button Group</h6>
              <div className="button-wrapper button-outlined">
                {ButtonGroupsIcon.map((group, groupIndex) => (
                  <div key={groupIndex} className={`${group.groupClass}`}>
                    {group.buttons.map((Icon, btnIndex) => (
                      <Button
                        key={btnIndex}
                        color="outline-primary"
                        className="d-flex align-items-center justify-content-center"
                      >
                        {Icon}
                      </Button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Col>
          <Col xxl="4" xs="12" className="box-col-12">
            <div className="card-wrapper border rounded-3 h-100">
              <h6 className="sub-title fw-bold">Button Group Sizes</h6>
              <div className="button-wrapper">
                {ButtonGroupSizes.map((group: ButtonGroupData, index: number) => (
                  <div className={group.groupClass} key={index}>
                    {group.labels.map((label: string, i: number) => (
                      <Button key={i} color="outline-primary" className={`btn-outline-primary ${group.btnSize}`}>
                        {label}
                      </Button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default ButtonGroups;
