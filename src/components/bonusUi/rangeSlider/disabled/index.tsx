import { Col } from "reactstrap";
import DisabledForm from "./DisabledForm";
import { CardHeaderData } from "@/data/bonusUi/RangeSlider";
import CommonCardWrapper from "@/components/shared/CardWrapper";

const Disabled = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.Disabled}>
        <DisabledForm />
      </CommonCardWrapper>
    </Col>
  );
};

export default Disabled;
