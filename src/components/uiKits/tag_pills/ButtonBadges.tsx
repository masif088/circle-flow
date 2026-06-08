import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, SimpleBadgeButtons } from "@/data/uiKits/TagPills";
import { Badge, Button, Col } from "reactstrap";

const ButtonBadges = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.ButtonBadges}>
        <div className="badge-flex">
          {SimpleBadgeButtons.map((btn, index) => (
            <Button color="transparent" className={btn.buttonClass} key={index}>
              {btn.label}
              <Badge color="transparent" className={btn.badgeClass}>
                {btn.badgeCount}
              </Badge>
            </Button>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ButtonBadges;
