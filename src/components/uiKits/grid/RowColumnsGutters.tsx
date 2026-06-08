import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, Columns } from "@/data/uiKits/Grid";
import { Col, Container, Row } from "reactstrap";

const RowColumnsGutters = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.RowColumnsGutters} bodyClass="r-c-gutter">
        <Container className="text-center">
          <Row xs="2" md="3" xl="4" xxl="5" className="g-2 g-lg-3">
            {Columns.map((text, index) => (
              <Col key={index}>
                <div className="p-10">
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
export default RowColumnsGutters;
