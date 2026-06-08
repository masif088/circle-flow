import { Col, Input, Label, Row } from "reactstrap";

const VolumeBulkDiscount = () => {
  return (
    <div className="meta-body">
      <Row className="g-3">
        <Col xs="12">
          <Label htmlFor="validationQuantity">Quantity</Label>
          <Input id="validationQuantity" type="number" placeholder="Quantity" />
        </Col>
        <Col xs="12">
          <Row className="g-3">
            <Col sm="6">
              <Label htmlFor="projectType">Discount Type</Label>
              <Input type="select" id="projectType">
                <option>Fixed Price </option>
                <option value="1">Percentage(%)</option>
              </Input>
            </Col>
            <Col sm="6">
              <Label htmlFor="projectType">Value</Label>
              <Input type="number" placeholder="Discount" />
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default VolumeBulkDiscount;
