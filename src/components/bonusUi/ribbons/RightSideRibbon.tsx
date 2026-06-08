import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, RightSideData } from "@/data/bonusUi/Ribbons";
import { Col, Row } from "reactstrap";

const RightSideRibbon = () => {
  return (
    <Row>
      <Col sm="12" xl="12">
        <CommonCardWrapper heading={CardHeaderData.RightSideRibbon}>
          <Row className="g-3">
            {RightSideData &&
              RightSideData.map((item, index) => (
                <Col xl="4" sm="6" key={index}>
                  <div className={item.classMain}>
                    <div className={item.ribbonClass}>{item.ribbonText}</div>
                    {item.subText}
                  </div>
                </Col>
              ))}
          </Row>
        </CommonCardWrapper>
      </Col>
    </Row>
  );
};
export default RightSideRibbon;
