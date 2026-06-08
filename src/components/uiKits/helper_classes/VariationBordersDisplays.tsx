import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BorderSideClasses, BorderZeroClasses, CardHeaderData, RoundedClasses } from "@/data/uiKits/HelperClasses";
import { Col, Row } from "reactstrap";

const VariationBordersDisplays = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.VariationBordersDisplays} bodyClass="main-divider">
        <Row className="g-3">
          <Col xl="4" sm="6">
            <div className="border-wrapper h-100 border">
              <h6 className="mb-3">Additive Border</h6>
              {BorderSideClasses.map((borderClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box bg-light ${borderClass}`}></div>
                  <span>{borderClass}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xl="4" sm="6">
            <div className="border-wrapper h-100 border subtract-border">
              <h6 className="mb-3">Subtractive Border</h6>
              {BorderZeroClasses.map((borderClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-box bg-light border ${borderClass}`}></div>
                  <span>{borderClass}</span>
                </div>
              ))}
            </div>
          </Col>
          <Col xl="4" sm="6">
            <div className="border-wrapper h-100 border">
              <h6 className="mb-3">Additive Radius</h6>
              {RoundedClasses.map((radiusClass, index) => (
                <div key={index} className="helper-common-box">
                  <div className={`helper-radius radius-wrapper ${radiusClass}`}></div>
                  <span>{radiusClass}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default VariationBordersDisplays;
