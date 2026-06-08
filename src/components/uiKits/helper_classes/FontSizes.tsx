import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, FontSize } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const FontSizes = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.FontSizes}>
        <div className="gradient-border">
          {FontSize.map((size) => (
            <div className="font-wrapper border" key={size}>
              <div className={`f-${size}`}>{`Font-size f-${size}`}</div>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default FontSizes;
