import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Grid";
import { Col, Container, Row } from "reactstrap";

const HorizontalGutters = () => {
  return (
    <Col xl="7">
      <CommonCardWrapper heading={CardHeaderData.HorizontalGutters} bodyClass="h-gutter">
        <Container className="px-4 text-center">
          <Row className="gx-5 gy-sm-0 g-3">
            <Col>
              <div className="p-3">
                <span>Custom column padding</span>
              </div>
            </Col>
            <Col>
              <div className="p-3">
                <span>Custom column padding</span>
              </div>
            </Col>
          </Row>
        </Container>
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalGutters;
