import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, FontWeightData } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const FontWeight = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.FontWeight}>
        {FontWeightData.map((item, index) => (
          <div key={index} className="helper-common-box">
            <div className={item.className}>{item.text}</div>
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default FontWeight;
