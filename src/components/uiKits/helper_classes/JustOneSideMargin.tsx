import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OnlyMarginHelpers, Sizes } from "@/data/uiKits/HelperClasses";
import { Col, Row } from "reactstrap";

const JustOneSideMargin = () => {
  return (
    <Col xl="12">
      <CommonCardWrapper heading={CardHeaderData.JustOneSideMargin}>
        <Row className="g-3">
          {OnlyMarginHelpers.map(({ direction, classPrefix }) => (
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

export default JustOneSideMargin;
