import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, InlineTextEleListItems } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const InlineTextElements = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderItems.InlineTextElements}>
        <div className="d-flex flex-column gap-3">
          {InlineTextEleListItems.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default InlineTextElements;
