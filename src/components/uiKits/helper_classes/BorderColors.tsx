import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BorderFillClasses, CardHeaderData } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const BorderColors = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.BorderColors} bodyClass="main-divider">
        <div className="gradient-border">
          {BorderFillClasses.map((borderClass, index) => (
            <div key={index} className="helper-common-box">
              <div className={`helper-box ${borderClass} border fill-wrapper`}></div>
              <span>{borderClass}</span>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderColors;
