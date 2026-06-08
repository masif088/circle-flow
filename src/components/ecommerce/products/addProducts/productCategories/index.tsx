import React, { useState } from "react";
import { Button, Col, Form, Label, Row } from "reactstrap";
import { ActiveCallbackProp } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import { Select } from "antd";
import CreateNewCategory from "./CreateNewCategory";

const ProductCategories: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const handleButtonClick = (id: number) => {
    activeCallBack(id);
  };

  return (
    <div className="sidebar-body common-form e-category">
      <CreateNewCategory modal={modal} toggle={toggle} />
      <Form className="common-form">
        <Row className="g-3">
          <Col md>
            <Label>Add Category</Label>
            <Select
              className="w-100 selectpicker"
              defaultValue={[
                { label: "Footwear", value: "Footwear" },
                { label: "Baby Care Products", value: "Baby Care Products" },
              ]}
              options={[
                { label: "Toys & games", value: "Toys & games" },
                { label: "Footwear", value: "Footwear" },
                { label: "Furniture and Decor", value: "Furniture and Decor" },
                { label: "Baby Care Products", value: "Baby Care Products" },
                { label: "Accessories", value: "Accessories" },
                { label: "Sportswear", value: "Sportswear" },
              ]}
              mode="tags"
            />
          </Col>
          <div className="col-auto">
            <div className="category-btn">
              <Button color="light-primary" className="button-primary" onClick={toggle}>
                <i className="me-2 fa fa-plus"> </i>Create New Category
              </Button>
            </div>
          </div>
          <Col sm="12" className="common-tagify">
            <Label>Add Tag</Label>
            <Select
              className="w-100 selectpicker"
              defaultValue={[
                { label: "watches", value: "watches" },
                { label: "sports", value: "sports" },
                { label: "clothes", value: "clothes" },
                { label: "bottles", value: "bottles" },
              ]}
              mode="tags"
              notFoundContent={null}
              open={false}
              showSearch={false}
            />
          </Col>
          <Col xs="12" className="product-buttons">
            <Button color="transparent" onClick={() => handleButtonClick(2)}>
              <SvgIcon iconId="back-arrow" />
              Previous
            </Button>
            <Button color="transparent" onClick={() => handleButtonClick(4)}>
              Next
              <SvgIcon iconId="front-arrow" />
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ProductCategories;
