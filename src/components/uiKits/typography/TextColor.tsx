import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, ColoredTextListItems } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const TextColor = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderItems.TextColor}>
        <div className="d-flex flex-column gap-3">
          {ColoredTextListItems.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default TextColor;
