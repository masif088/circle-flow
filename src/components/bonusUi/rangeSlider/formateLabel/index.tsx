import { Col } from "reactstrap";
import FormateLabelForm from "./FormateLabelForm";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/RangeSlider";

const FormateLabel = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.FormateLabel}>
        <FormateLabelForm />
      </CommonCardWrapper>
    </Col>
  );
};

export default FormateLabel;
