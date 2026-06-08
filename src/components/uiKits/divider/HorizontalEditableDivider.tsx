import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, LinearDoubleDividerData } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const HorizontalEditableDivider = () => {
  return (
    <Col md="6">
      <CommonCardWrapper
        heading={CardHeaderItems.HorizontalEditableDivider}
        bodyClass="main-divider horizontal-variation"
      >
        {LinearDoubleDividerData.map((item, index) => (
          <div key={index} className={item.className} contentEditable={false}>
            {item.text}
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalEditableDivider;
