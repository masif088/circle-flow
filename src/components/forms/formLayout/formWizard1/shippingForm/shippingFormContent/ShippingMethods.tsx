import { ShippingMethodsData } from "@/data/forms/FormLayout";
import { ShippingProps } from "@/types/forms";
import React from "react";
import { Col, Form, Input, Label, Row } from "reactstrap";

const ShippingMethods: React.FC<ShippingProps> = ({ radioBoxValues, updateFormData }) => {
  const { shippingMethod } = radioBoxValues;
  return (
    <Col xxl="7" md="6" className="box-col-6">
      <h6>Delivery Options</h6>
      <Row className="shipping-method g-3 mt-0 flex-column">
        {ShippingMethodsData.map((data, index) => (
          <Col sm="12" key={index}>
            <div className="card-wrapper border rounded-3 h-100 light-card">
              <Form check={true} className="radio radio-primary">
                <Input
                  id={data.value}
                  type="radio"
                  name="shippingMethod"
                  value={data.value}
                  checked={shippingMethod === data.value}
                  onChange={updateFormData}
                />
                <Label className="mb-0" htmlFor={data.value} check>
                  {data.label}
                </Label>
              </Form>
              {data.date ? <Input className="future-date" type="date" /> : <p>{data.details}</p>}
            </div>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default ShippingMethods;
