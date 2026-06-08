import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ButtonData, CardHeaderData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const FlatButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.FlatButtons} bodyClass="common-flex">
        {ButtonData.map((btn, index) => (
          <Button key={index} color={btn.variant} className="btn-square">
            {btn.label}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default FlatButtons;
