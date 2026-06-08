import { Col, Input, Label, Row } from "reactstrap";

const PercentageBasedDiscount = () => {
  return (
    <div className="meta-body">
      <Row className="g-3">
        <Col md="12">
          <Label for="validationDiscount">Discount Percentage</Label>
          <Input id="validationDiscount" type="number" placeholder="Discount" />
        </Col>
      </Row>
    </div>
  );
};

export default PercentageBasedDiscount;
