import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, Items } from "@/data/uiKits/Grid";
import { Col, Container, Row } from "reactstrap";

const VerticalGutters = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.VerticalGutters} bodyClass="v-gutter">
        <Container className="overflow-hidden text-center">
          <Row className="gy-3">
            {Items.map((text, index) => (
              <Col key={index} xs="6">
                <div className="p-3">
                  <span>{text}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </CommonCardWrapper>
    </Col>
  );
};
export default VerticalGutters;
