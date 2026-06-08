import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BadgeButtons, CardHeaderData } from "@/data/uiKits/TagPills";
import { Badge, Button, Col, Row } from "reactstrap";
import ButtonBadges from "./ButtonBadges";

const PositionedBadges = () => {
  return (
    <Col sm="12" xl="6">
      <Row>
        <Col xs="12">
          <CommonCardWrapper heading={CardHeaderData.PositionedBadges}>
            <div className="badge-flex">
              {BadgeButtons.map((item, index) => (
                <Button color={item.buttonColor} className={item.buttonClass} key={index}>
                  {item.iconClass && <i className={item.iconClass}></i>}
                  {item.text && item.text}
                  <Badge
                    color="transparent"
                    className={`position-absolute top-0 start-100 translate-middle ${
                      item.visuallyHidden
                        ? "badge-p-5 bg-danger border border-light rounded-circle"
                        : "rounded-pill bg-danger"
                    }`}
                  >
                    {item.visuallyHidden ? <span className="visually-hidden">New alerts</span> : item.badgeCount}
                  </Badge>
                </Button>
              ))}
            </div>
          </CommonCardWrapper>
        </Col>
        <ButtonBadges />
      </Row>
    </Col>
  );
};
export default PositionedBadges;
