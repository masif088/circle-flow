import { HomeAndOfficeAddressData } from "@/data/forms/FormLayout";
import { ShippingProps } from "@/types/forms";
import React from "react";
import { Badge, Col, Form, Input, Label, Row } from "reactstrap";

const HomeAndOfficeAddress: React.FC<ShippingProps> = ({ radioBoxValues, updateFormData }) => {
  return (
    <Row className="g-3 mt-0 flex-column">
      {HomeAndOfficeAddressData.map((data, index) => (
        <Col xs="12" key={index}>
          <div className="card-wrapper border rounded-3 h-100 light-card">
            <div className="collect-address">
              <div className="d-flex gap-2 align-items-center">
                <Form check={true} className="radio radio-primary">
                  <Input
                    id={data.value}
                    type="radio"
                    name="address"
                    value={data.value}
                    checked={radioBoxValues.address === data.value}
                    onChange={updateFormData}
                  />
                  <Label className="mb-0" htmlFor={data.value} check>
                    {data.name}
                  </Label>
                </Form>
              </div>
              <div className="card-icon">
                <i className="fa fa-pencil" />
                <i className="fa fa-trash-o" />
                <Badge color="primary" class="badge-primary">
                  {data.label}
                </Badge>
              </div>
            </div>
            <div className="shipping-address">
              <span>
                <strong>Address: </strong>
                {data.address}
              </span>
              <span>
                <strong>Pincode: </strong>
                {data.pincode}
              </span>
              <span>
                <strong>Contact: </strong>
                {data.contact}
              </span>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default HomeAndOfficeAddress;
