import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, FontColorData } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const TextColors = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.TextColors} bodyClass="txt-space">
        {FontColorData.map((item, index) => (
          <div key={index} className={item.className}>
            {item.description}
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default TextColors;
