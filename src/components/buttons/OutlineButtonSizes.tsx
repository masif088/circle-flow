import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OutlineButtons } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const OutlineButtonSizes = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.OutlineButtonSizes} bodyClass="common-flex align-items-center">
        {OutlineButtons.map(({ id, label, color, size, borderRadiusClass }) => {
          return (
            <Button
              key={id}
              color={color}
              className={borderRadiusClass}
              outline
              size={size === "xs" ? undefined : size}
            >
              {label}
            </Button>
          );
        })}
      </CommonCardWrapper>
    </Col>
  );
};
export default OutlineButtonSizes;
