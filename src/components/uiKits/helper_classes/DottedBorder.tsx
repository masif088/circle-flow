import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const DottedBorder = () => {
  return (
    <Col xl="3">
      <CommonCardWrapper heading={CardHeaderData.DottedBorder}>
        <div className="helper-common-box helper-p-wrapper">
          <div className="border-common-box border-s-dotted b-width-1">b-width-1</div>
          <div className="border-common-box border-s-dotted b-width-2">b-width-2</div>
          <div className="border-common-box border-s-dotted b-width-3">b-width-3</div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default DottedBorder;
