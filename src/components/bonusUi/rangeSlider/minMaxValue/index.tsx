import { Col } from "reactstrap";
import MinMaxValueForm from "./MinMaxValueForm";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/RangeSlider";

const MinMaxValue = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.MinMaxValue}>
        <MinMaxValueForm />
      </CommonCardWrapper>
    </Col>
  );
};

export default MinMaxValue;
