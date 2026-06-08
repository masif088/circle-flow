import { ActiveCallbackProp } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import React, { useCallback, useState } from "react";
import { Button, Col, Form, Input, Label, Row, TabContent, TabPane } from "reactstrap";
import Bogo from "./Bogo";
import FixedPriceDiscount from "./FixedPriceDiscount";
import PercentageBasedDiscount from "./PercentageBasedDiscount";
import ProductPriceDiscountNav from "./ProductPriceDiscountNav";
import VolumeBulkDiscount from "./VolumeBulkDiscount";

const ProductPriceDiscount: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const [steps, setSteps] = useState(1);
  const PriceDiscountActiveCallBack = useCallback((tab: number) => setSteps(tab), []);
  const handleButtonClick = (id: number) => {
    activeCallBack(id);
  };

  return (
    <Form className="price-wrapper common-form">
      <Row className="g-3">
        <Col sm="6">
          <Label htmlFor="initialCost">Initial Price</Label>
          <Input id="initialCost" type="number" placeholder="Price" />
        </Col>
        <Col sm="6">
          <Label htmlFor="sellingPrice">Selling Price</Label>
          <Input id="sellingPrice" type="number" placeholder="Price" />
        </Col>
        <Col xs="12">
          <Label>
            Product Discount Options<i className="icon-help-alt ms-1"></i>
          </Label>
          <ProductPriceDiscountNav activeCallBack={PriceDiscountActiveCallBack} steps={steps} />
          <TabContent className="custom-input" activeTab={steps}>
            <TabPane tabId={1}>
              <FixedPriceDiscount />
            </TabPane>
            <TabPane tabId={2}>
              <Bogo />
            </TabPane>
            <TabPane tabId={3}>
              <PercentageBasedDiscount />
            </TabPane>
            <TabPane tabId={4}>
              <VolumeBulkDiscount />
            </TabPane>
          </TabContent>
        </Col>
        <Col xs="12" className="product-buttons">
          <Button color="transparent" onClick={() => handleButtonClick(3)}>
            <SvgIcon iconId="back-arrow" />
            Previous
          </Button>
          <Button color="transparent" onClick={() => handleButtonClick(5)}>
            Next
            <SvgIcon iconId="front-arrow" />
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default ProductPriceDiscount;
