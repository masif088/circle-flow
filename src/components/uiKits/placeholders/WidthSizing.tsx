import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Placeholders";
import { CardBody, Col, Placeholder, Row } from "reactstrap";

const WidthSizing = () => {
  return (
    <Col xxl="6" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.WidthSizing}>
        <Row className="gy-3">
          <Col xxl="12" md="6" className="box-col-6">
            <div className="card-wrapper border rounded-3 h-100">
              <h6 className="sub-title pb-1">Width</h6>
              <p className="f-m-light">
                You can change the width through grid column classes, width utilities, or inline styles.
                <code> (like: w-25 , w-50 , w-75 , w-100 ) </code>
              </p>
              <CardBody className="p-0">
                <Placeholder animation="glow" tag="p">
                  <Placeholder color="light" className="w-50" />
                  <Placeholder color="light" className="w-75" />
                  <Placeholder color="light" className="w-100" />
                  <Placeholder color="light" className="w-25" />
                </Placeholder>
              </CardBody>
            </div>
          </Col>
          <Col xxl="12" md="6" className="box-col-6">
            <div className="card-wrapper border rounded-3 h-100">
              <h6 className="sub-title pb-1">Sizing</h6>
              <p className="f-m-light">
                The size of <code>placeholder</code> are based on the typographic style of the parent element. Customize
                them with sizing modifiers: <code>placeholder-lg, placeholder-sm, or placeholder-xs</code>.
              </p>
              <CardBody className="p-0">
                <Placeholder animation="glow" tag="p">
                  <Col xs="12">
                    <Placeholder size="lg" color="light" className="w-100" />
                  </Col>
                  <Col xs="12">
                    <Placeholder size="md" color="light" className="w-100" />
                  </Col>
                  <Col xs="12">
                    <Placeholder size="sm" color="light" className="w-100" />
                  </Col>
                  <Col xs="12">
                    <Placeholder size="xs" color="light" className="w-100" />
                  </Col>
                </Placeholder>
              </CardBody>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default WidthSizing;
