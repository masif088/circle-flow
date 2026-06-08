import CommonCardWrapper from "@/components/shared/CardWrapper";
import {
  AlertLightClasses,
  BackgroundColorClasses,
  CardHeaderData,
  LightHelperClasses,
} from "@/data/uiKits/HelperClasses";
import { Col, Row } from "reactstrap";

const BackgroundColors = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.BackgroundColors} bodyClass="main-divider">
        <Row className="g-3">
          <Col xl="4" sm="6">
            <div className="border-wrapper h-100 border">
              <h6 className="mb-3">Dark Backgrounds</h6>
              {BackgroundColorClasses.map((bgClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box ${bgClass}`}></div>
                  <span>{bgClass}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xl="4" sm="6">
            <div className="border-wrapper h-100 border">
              <h6 className="mb-3">Light Backgrounds</h6>
              {AlertLightClasses.map((alertClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box ${alertClass}`}></div>
                  <span>{alertClass}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xl="4" sm="12">
            <div className="border-wrapper h-100 border">
              <h6 className="mb-3">Extended Background Colors</h6>
              {LightHelperClasses.map((className, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box ${className}`}></div>
                  <span>{className}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default BackgroundColors;
