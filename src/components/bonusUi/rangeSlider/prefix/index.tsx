import { Col } from "reactstrap";
import PrefixForm from "./PrefixForm";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/RangeSlider";

const Prefix = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.Prefix}>
        <PrefixForm />
      </CommonCardWrapper>
    </Col>
  );
};

export default Prefix;
