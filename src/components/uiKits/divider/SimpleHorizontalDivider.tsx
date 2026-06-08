import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, HorizontalDividerColors } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const SimpleHorizontalDivider = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderItems.SimpleHorizontalDivider} bodyClass="main-divider">
        {HorizontalDividerColors.map((color, index) => (
          <div key={index} className={`divider-h-line bg-${color}`}></div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default SimpleHorizontalDivider;
