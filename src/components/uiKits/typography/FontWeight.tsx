import CommonCardWrapper from "@/components/shared/CardWrapper";
import { FontWeightItems, CardHeaderItems } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const FontWeight = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderItems.FontWeight} bodyClass="d-flex flex-column gap-3">
        {FontWeightItems.map((item, index) => (
          <span key={index}>{item.fontWeight}</span>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default FontWeight;
