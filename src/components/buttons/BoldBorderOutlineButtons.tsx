import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OutlineButtonData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const BoldBorderOutlineButtons = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.BoldBorderOutlineButtons} bodyClass="common-flex">
        {OutlineButtonData.map((btn, index) => (
          <Button
            key={index}
            color={btn.color}
            outline
            className={`btn-outline-${btn.color}-2x ${btn.extraClass || ""}`}
          >
            {btn.label}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default BoldBorderOutlineButtons;
