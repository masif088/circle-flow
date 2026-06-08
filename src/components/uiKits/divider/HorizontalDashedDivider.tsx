import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, IconDividerData } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const HorizontalDashedDivider = () => {
  return (
    <Col xxl="4" md="6" className="box-col-6">
      <CommonCardWrapper heading={CardHeaderItems.HorizontalDashedDivider} bodyClass="main-divider">
        {IconDividerData.map((item, index) => (
          <div key={index} className={item.wrapperClass}>
            <div className={item.circleClass}>
              <i className={item.iconClass}></i>
            </div>
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalDashedDivider;
