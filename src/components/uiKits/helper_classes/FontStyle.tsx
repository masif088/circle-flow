import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, FontStyleData } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const FontStyle = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.FontStyle} bodyClass="main-divider">
        {FontStyleData.map((item, index) => (
          <p key={index} className={item.className}>
            This is a <strong>{item.label}</strong> font-style
          </p>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default FontStyle;
