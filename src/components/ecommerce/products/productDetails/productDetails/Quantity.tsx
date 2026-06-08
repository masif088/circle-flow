"use client";
import { useState } from "react";
import { Col, Row } from "reactstrap";

export const Quantity = () => {
  const [quantity, setQuantity] = useState<number>(1);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <>
      <Row className="g-sm-3 g-1">
        <Col sm="4">
          <h6 className="product-title">Quantity</h6>
        </Col>
        <Col sm="8">
          <div className="touchspin-wrapper justify-content-start">
            <button className="decrement-touchspin btn-touchspin touchspin-primary" onClick={decrement} type="button">
              <i className="fa fa-minus"></i>
            </button>

            <input className="input-touchspin spin-outline-primary" type="number" value={quantity} readOnly />

            <button className="increment-touchspin btn-touchspin touchspin-primary" onClick={increment} type="button">
              <i className="fa fa-plus"></i>
            </button>
          </div>
        </Col>
      </Row>
      <hr />
    </>
  );
};
