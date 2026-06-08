import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const DashedBorder = () => {
  return (
    <Col xl="3">
      <CommonCardWrapper heading={CardHeaderData.DashedBorder}>
        <div className="helper-common-box helper-p-wrapper">
          <div className="border-common-box border-s-dashed b-width-1">b-width-1</div>
          <div className="border-common-box border-s-dashed b-width-2">b-width-2</div>
          <div className="border-common-box border-s-dashed b-width-3">b-width-3</div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default DashedBorder;
