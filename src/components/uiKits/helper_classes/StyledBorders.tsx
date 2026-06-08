import CommonCardWrapper from "@/components/shared/CardWrapper";
import {
  BorderColorClasses,
  BorderRadiusClasses,
  BorderWidthClasses,
  CardHeaderData,
  TextColorClasses,
} from "@/data/uiKits/HelperClasses";
import { Col, Row } from "reactstrap";

const StyledBorders = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.StyledBorders} bodyClass="main-divider">
        <Row className="g-3">
          <Col xxl="3" sm="6">
            <div className="border-wrapper h-100 alert-light-light dark-helper">
              <h6 className="mb-3">Custom Border-radius Class</h6>
              {BorderRadiusClasses.map((radiusClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box ${radiusClass} bg-light border`}></div>
                  <span>{radiusClass}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xxl="3" sm="6">
            <div className="border-wrapper h-100 alert-light-light dark-helper">
              <h6 className="mb-3">Border Color</h6>
              {BorderColorClasses.map((color, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box border border-${color}`}></div>
                  <span>{`border-${color}`}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xxl="3" sm="6">
            <div className="border-wrapper h-100 alert-light-light dark-helper">
              <h6 className="mb-3">Border Width</h6>
              {BorderWidthClasses.map((borderClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box border ${borderClass}`}></div>
                  <span>{borderClass}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xxl="3" sm="6">
            <div className="border-wrapper alert-light-light h-100 dark-helper">
              <h6 className="mb-3">Text Colors</h6>
              {TextColorClasses.map((color, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box helper-text border txt-${color} ${color === "light" ? "bg-dark" : ""}`}>
                    C
                  </div>
                  <span>{`txt-${color}`}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default StyledBorders;
