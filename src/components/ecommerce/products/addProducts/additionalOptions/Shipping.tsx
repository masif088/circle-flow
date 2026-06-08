import { AdditionalOptionsProps } from "@/types/products";
import React from "react";
import { Col, Form, Input, Label, Row } from "reactstrap";
import Footer from "./Footer";

const Shipping: React.FC<AdditionalOptionsProps> = ({ additionalActiveCallBack }) => {
  return (
    <div className="meta-body">
      <Form className="common-form">
        <Row className="g-3">
          <Col xs="12">
            <Row>
              <Col xs="12">
                <Label htmlFor="exampleFormControlInput1">Weight (kg)</Label>
                <i className="icon-help-alt ms-1"></i>
              </Col>
              <Col xs="12">
                <Input id="inputCitya" type="number" />
                <p className="f-light">
                  Decide if the product is a digital or physical item. Shipping may be necessary for real-world items.
                </p>
              </Col>
            </Row>
          </Col>
          <Col xs="12">
            <Row className="gx-xl-3 gx-md-2 gy-md-0 g-2">
              <Col xs="12">
                <Label htmlFor="exampleFormControlInput1">Dimensions</Label>
                <i className="icon-help-alt ms-1"></i>
              </Col>
              <Col md="4" sm="6">
                <Input id="inputCityb" type="number" placeholder="Length[l]" />
              </Col>
              <Col md="4" sm="6">
                <Input id="inputCityc" type="number" placeholder="Width[w]" />
              </Col>
              <Col md="4">
                <Input id="inputCityd" type="number" placeholder="Height[h]" />
              </Col>
            </Row>
          </Col>
          <Col xs="12">
            <Row>
              <Col xs="12">
                <Label htmlFor="exampleFormControlInput1">Shipping Class</Label>
              </Col>
              <Col md="12">
                <Input type="select" id="inputState1">
                  <option>Basic Shipping</option>
                  <option>Expedited Shipping</option>
                  <option>International Shipping</option>
                  <option>Free Shipping</option>
                  <option>Same-Day or Next-Day Shipping</option>
                  <option>Flat Rate Shipping</option>
                  <option>Local Pickup</option>
                </Input>
              </Col>
            </Row>
          </Col>
          <Footer previousId={2} nextId={4} activeCallBack={additionalActiveCallBack} />
        </Row>
      </Form>
    </div>
  );
};

export default Shipping;
