import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OnlyPaddingHelpers, Sizes } from "@/data/uiKits/HelperClasses";
import { Col, Row } from "reactstrap";

const OnlyOneSidePadding = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.OnlyOneSidePadding}>
        <Row className="g-3">
          {OnlyPaddingHelpers.map(({ direction, classPrefix }) => (
            <Col xxl="3" sm="6" key={direction}>
              <div className="border-wrapper h-100 alert-light-light dark-helper">
                <h6 className="mb-3">Padding {direction}</h6>
                <div className="common-p-box">
                  {Sizes.map((size) => (
                    <span key={size}>{`${classPrefix}-${size}`}</span>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default OnlyOneSidePadding;
