import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/RangeSlider";
import { Col } from "reactstrap";
import DefaultRangeSliderForm from "./DefaultRangeSliderForm";

const DefaultRangeSlider = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultRangeSlider}>
        <DefaultRangeSliderForm />
      </CommonCardWrapper>
    </Col>
  );
};

export default DefaultRangeSlider;
