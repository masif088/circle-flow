import { ActiveCallbackProp } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import SimpleMdeReact from "react-simplemde-editor";
import { Button, Col, Form, Input, Label, Row } from "reactstrap";

const AddProductDetails: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const handleNextButtonClick = () => {
    activeCallBack(2);
  };

  return (
    <div className="sidebar-body">
      <Form className="common-form">
        <Row className="g-3">
          <Col xs="12">
            <Label for="productSku">Product SKU</Label>
            <Input placeholder="Project Name" />
          </Col>
          <Col md="12">
            <Label for="productTitle">Product Title</Label>
            <Input type="text" placeholder="Project Name" />
          </Col>
          <Col md="12">
            <Label>Product Description</Label>
            <div className="toolbar-box">
              <SimpleMdeReact options={{ autofocus: true, spellChecker: false }} />
            </div>
          </Col>
          <Col xs="12" className="product-buttons">
            <Button color="transparent" className="m-0" onClick={handleNextButtonClick}>
              Next
              <SvgIcon iconId="front-arrow" />
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default AddProductDetails;
