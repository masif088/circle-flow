import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, GradientButtons, PillAirGradientButtons, SquareGradientButtons } from "@/data/buttons/Buttons";
import { Button, Col, Row } from "reactstrap";

const RadialButtons = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.RadialButtons}>
        <Row className="g-3">
          <Col xl="4" sm="6">
            <div className="card-wrapper border rounded-3 bg-light">
              <h6 className="sub-title fw-bold">Default Gradient Buttons</h6>
              <div className="common-flex">
                {GradientButtons.map((btn) => (
                  <Button key={btn.id} className={btn.className}>
                    {btn.label}
                  </Button>
                ))}
              </div>
            </div>
          </Col>
          <Col xl="4" sm="6">
            <div className="card-wrapper border rounded-3 bg-light">
              <h6 className="sub-title fw-bold">Flat Gradient Buttons</h6>
              <div className="common-flex">
                {SquareGradientButtons.map((btn) => (
                  <Button key={btn.id} className={btn.className}>
                    {btn.label}
                  </Button>
                ))}
              </div>
            </div>
          </Col>
          <Col xl="4" sm="12">
            <div className="card-wrapper border rounded-3 bg-light">
              <h6 className="sub-title fw-bold">Rounded Gradient Buttons</h6>
              <div className="common-flex">
                {PillAirGradientButtons.map((btn) => (
                  <Button key={btn.id} className={btn.className}>
                    {btn.label}
                  </Button>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default RadialButtons;
