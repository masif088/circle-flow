import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const SimpleVerticalDivider = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderItems.SimpleVerticalDivider} bodyClass="main-divider">
        <div className="common-align">
          <div className="vr bg-primary"></div>
          <div className="vr bg-secondary"></div>
          <div className="vr bg-success"></div>
          <div className="vr bg-info"></div>
          <div className="vr bg-warning"> </div>
          <div className="vr bg-danger"></div>
          <div className="vr bg-dark"></div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default SimpleVerticalDivider;
