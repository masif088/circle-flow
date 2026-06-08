import { AdditionalOptionsProps } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import { Button, Col, Form, Input, Label, Row } from "reactstrap";

const Inventory: React.FC<AdditionalOptionsProps> = ({ activeCallBack, additionalActiveCallBack }) => {
  const handlePreButtonClick = (id: number) => {
    activeCallBack?.(id);
  };
  const handleNextButtonClick = (id: number) => {
    additionalActiveCallBack?.(id);
  };
  return (
    <div className="meta-body">
      <Form className="common-form">
        <Row className="g-3">
          <Col sm="6">
            <Label>Stock Availability</Label>
            <Input type="select">
              <option>In stock</option>
              <option value="1">Out of stock</option>
              <option value="2">Pre-order</option>
            </Input>
          </Col>
          <Col sm="6">
            <Label>Low Stock Level</Label>
            <Input type="select">
              <option>Low Stock (5 or less)</option>
              <option value="1">Low Stock (10 or less)</option>
              <option value="2">Low Stock (20 or less)</option>
              <option value="2">Low Stock (25 or less)</option>
              <option value="2">Low Stock (30 or less)</option>
            </Input>
          </Col>
          <Col xxl="4" sm="6">
            <Label htmlFor="exampleFormControlInputa">
              Stock Quantity <span className="txt-danger">*</span>
            </Label>
            <Input id="exampleFormControlInputa" type="number" placeholder="Quantity" />
          </Col>
          <Col xxl="4" sm="6">
            <Label>
              Restock Date <span className="txt-danger">*</span>
            </Label>
            <div className="input-group flatpicker-calender product-date">
              <Input id="datetime-local2" type="date" />
            </div>
          </Col>
          <Col xxl="4" xs="12">
            <Label htmlFor="exampleFormControlInputc">
              Pre-Order <span className="txt-danger">*</span>
            </Label>
            <Input id="exampleFormControlInputc" type="number" placeholder="Quantity" />
          </Col>
          <Col xs="12">
            <div className="form-check">
              <Input id="gridCheck" type="checkbox" />
              <Label check className="m-0" htmlFor="gridCheck">
                This is a digital product.
              </Label>
            </div>
          </Col>
          <Col xs="12" className="product-buttons">
            <Button color="transparent" onClick={() => handlePreButtonClick(4)}>
              <SvgIcon iconId="back-arrow" />
              Previous
            </Button>
            <Button color="transparent" onClick={() => handleNextButtonClick(2)}>
              Next
              <SvgIcon iconId="front-arrow" />
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default Inventory;
