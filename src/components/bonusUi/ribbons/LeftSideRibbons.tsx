import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, LeftSideData } from "@/data/bonusUi/Ribbons";
import { Col, Row } from "reactstrap";

const LeftSideRibbons = () => {
  return (
    <Row>
      <Col sm="12" xl="12">
        <CommonCardWrapper heading={CardHeaderData.LeftSideRibbons}>
          <Row className="g-3">
            {LeftSideData &&
              LeftSideData.map((item, index) => (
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
export default LeftSideRibbons;
