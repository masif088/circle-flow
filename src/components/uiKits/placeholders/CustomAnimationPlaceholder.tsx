import { Col, Row } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Placeholders";

const CustomAnimationPlaceholder = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.CustomAnimationPlaceholder} bodyClass="animation-placeholder">
        <Row className="gy-3">
          <Col sm="6">
            <div className="placeholder-body">
              <div className="placeholder-start">
                <div className="square"></div>
              </div>
              <div className="placeholder-end">
                <div className="placeholder-line placeholder-h-17 w-25 mb-2"></div>
                <div className="placeholder-line"></div>
                <div className="placeholder-line placeholder-h-8 w-50"></div>
                <div className="placeholder-line w-75"></div>
              </div>
            </div>
          </Col>
          <Col sm="6">
            <div className="placeholder-body">
              <div className="placeholder-start">
                <div className="square circle"></div>
              </div>
              <div className="placeholder-end">
                <div className="placeholder-line placeholder-h-17 w-25 mb-2"></div>
                <div className="placeholder-line"></div>
                <div className="placeholder-line placeholder-h-8 w-50"></div>
                <div className="placeholder-line w-75"></div>
              </div>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default CustomAnimationPlaceholder;
