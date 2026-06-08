import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, IconButtonData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const IconsButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.IconsButtons} bodyClass="common-flex visual-button">
        {IconButtonData.map((btn, index) => (
          <Button key={index} className={btn.className} color="transparent">
            {btn.icon}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default IconsButtons;
