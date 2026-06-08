import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DisabledButtonsData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const DisabledButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.DisabledButtons} bodyClass="common-flex">
        {DisabledButtonsData.map(({ id, label, color, outline, pill }) => (
          <Button key={id} color={color} outline={outline} disabled className={pill ? "btn-pill" : ""}>
            {label}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default DisabledButtons;
