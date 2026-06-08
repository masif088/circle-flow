import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, RoundedSizesData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const OutlineRoundedSizes = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.OutlineRoundedSizes} bodyClass="common-flex align-items-center">
        {RoundedSizesData.map(({ id, label, color, size }) => (
          <Button
            key={id}
            color={color}
            size={size === "xs" ? undefined : size}
            outline
            className={`btn-pill ${size === "xs" ? " btn-xs" : ""}`}
          >
            {label}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default OutlineRoundedSizes;
