import { Col } from "reactstrap";
import NegativeValueForm from "./NegativeValueForm";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/RangeSlider";

const NegativeValue = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.NegativeValue}>
        <NegativeValueForm />
      </CommonCardWrapper>
    </Col>
  );
};

export default NegativeValue;
