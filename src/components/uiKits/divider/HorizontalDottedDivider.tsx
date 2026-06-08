import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, DividerBodyThreeData } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const HorizontalDottedDivider = () => {
  return (
    <Col xxl="4" md="6" className="box-col-6">
      <CommonCardWrapper heading={CardHeaderItems.HorizontalDottedDivider} bodyClass="main-divider">
        {DividerBodyThreeData.map((item, index) => (
          <div key={index} className={item.className}>
            {item.text}
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalDottedDivider;
