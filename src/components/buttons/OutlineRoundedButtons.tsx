import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, PillButtons } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const OutlineRoundedButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.OutlineRoundedButtons} bodyClass="common-flex">
        {PillButtons.map(({ id, label, theme }) => {
          return (
            <Button key={id} color={theme} className="btn-pill" outline>
              {label}
            </Button>
          );
        })}
      </CommonCardWrapper>
    </Col>
  );
};
export default OutlineRoundedButtons;
