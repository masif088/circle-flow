import { AdditionalOptionsProps } from "@/types/products";
import { Select } from "antd";
import React, { useState } from "react";
import { Col, Form, Input, Label, Row } from "reactstrap";
import Footer from "./Footer";

const Variations: React.FC<AdditionalOptionsProps> = ({ additionalActiveCallBack }) => {
  const [selectedOption, setSelectedOption] = useState<string>("color");

  const options = {
    color: ["Red", "White", "Black", "Gray", "Green"],
    size: ["Small", "Extra Small", "Medium", "Large", "Extra Large"],
    material: ["Cotton", "Denim", "Fabric"],
    style: ["Festive", "Fusion", "Daily"],
  };

  const handleOptionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
  };

  return (
    <div className="meta-body">
      <Form className="common-form">
        <Row className="g-3">
          <Col xs="12">
            <Row className="g-2 product-tag">
              <Label className="d-block m-0">Colors</Label>
              <Select
                className="w-100"
                defaultValue={[
                  { label: "Green", value: "Green" },
                  { label: "Purple", value: "Purple" },
                  { label: "Yellow", value: "Yellow" },
                  { label: "Blue", value: "Blue" },
                ]}
                mode="tags"
                notFoundContent={null}
                open={false}
                showSearch={false}
              />
            </Row>
          </Col>
          <Col xs="12">
            <Label>Option Name</Label>
            <select className="form-select" id="option-variation" onChange={handleOptionChange} value={selectedOption}>
              <option value="color">Color</option>
              <option value="size">Size</option>
              <option value="material">Material</option>
              <option value="style">Style</option>
            </select>
          </Col>
          <Col xs="12">
            <Label>Options Value</Label>
            <Input type="select" id="option-value">
              {options[selectedOption as keyof typeof options]?.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </Input>
          </Col>
          <Footer previousId={3} nextId={5} activeCallBack={additionalActiveCallBack} />
        </Row>
      </Form>
    </div>
  );
};

export default Variations;
