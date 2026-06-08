import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ButtonSizesData, CardHeaderData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const ButtonSizes = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.ButtonSizes} bodyClass="common-flex align-items-center buttons-box">
        {ButtonSizesData.map(({ id, label, variant, size, borderRadiusClass }) => {
          const className = `button-light-${variant} ${borderRadiusClass}`;
          return (
            <Button key={id} color={className} className={className} size={size}>
              {label}
            </Button>
          );
        })}
      </CommonCardWrapper>
    </Col>
  );
};
export default ButtonSizes;
