import React from "react";
import { Col, Input, Label, Row } from "reactstrap";

const FixedPriceDiscount = () => {
  return (
    <div className="meta-body">
      <Row className="g-3">
        <Col xs="12">
          <Label for="validationDiscountPrice">Discount Price</Label>
          <Input id="validationDiscountPrice" type="number" placeholder="Discount" />
        </Col>
      </Row>
    </div>
  );
};

export default FixedPriceDiscount;
