import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, IconsTitleButtonsData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const IconsTitleButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper
        heading={CardHeaderData.IconsTitleButtons}
        bodyClass="common-flex visual-button visual-button1"
      >
        {IconsTitleButtonsData.map((btn, index) => (
          <Button key={index} className={btn.className} color={btn.color}>
            {btn.icon}
            <span className="ms-1">{btn.text}</span>
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default IconsTitleButtons;
