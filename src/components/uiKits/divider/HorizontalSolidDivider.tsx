import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, DividerItems } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const HorizontalSolidDivider = () => {
  return (
    <Col xxl="4" md="6" className="box-col-6">
      <CommonCardWrapper heading={CardHeaderItems.HorizontalSolidDivider} bodyClass="main-divider">
        {DividerItems.map((item, index) => (
          <div key={index} className={item.wrapperClass}>
            <div className={item.innerClass}>
              <i className={item.iconClass}></i>
              <span className={item.textClass}>{item.text}</span>
            </div>
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalSolidDivider;
