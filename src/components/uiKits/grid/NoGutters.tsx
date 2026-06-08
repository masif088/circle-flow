import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Grid";
import { Col, Row } from "reactstrap";

const NoGutters = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.NoGutters} bodyClass="no-gutter">
        <Row className="g-0 text-center">
          <Col sm="6" md="8">
            <div className="p-3">
              <span>col-sm-6 & col-md-8</span>
            </div>
          </Col>
          <Col xs="6" md="4">
            <div className="p-3">
              <span>col-md-4</span>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default NoGutters;
