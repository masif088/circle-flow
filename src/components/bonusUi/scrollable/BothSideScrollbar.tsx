import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BothSideScroll, CardHeaderData } from "@/data/bonusUi/Scrollable";
import ScrollBar from "react-perfect-scrollbar";
import { Col, Row } from "reactstrap";

const BothSideScrollbar = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.BothSideScrollbar}>
        <div className="scroll-bar-wrap">
          <ScrollBar className="scroll-demo custom-scrollbar custom-container">
            <div className="horz-scroll-content scroll-content-width">
              <Row>
                {BothSideScroll &&
                  BothSideScroll.map((item, index) => (
                    <Col xs="3" key={index}>
                      {item.text}
                    </Col>
                  ))}
              </Row>
            </div>
          </ScrollBar>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default BothSideScrollbar;
