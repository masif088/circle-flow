import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, PillButtons } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const RoundedButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.RoundedButtons} bodyClass="common-flex buttons-box">
        {PillButtons.map(({ id, label, theme }) => (
          <Button key={id} className={`btn-pill button-light-${theme}`} color="transparent">
            {label}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default RoundedButtons;
